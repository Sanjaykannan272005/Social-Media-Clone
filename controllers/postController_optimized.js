const { query, transaction } = require('../db_optimized');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const sharp = require('sharp'); // For image optimization

// Optimized multer configuration
const storage = multer.memoryStorage(); // Use memory storage for processing

const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|mp4|webm|mov/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb(new Error('Only images and videos are allowed'), false);
    }
};

const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024 // Reduced to 10MB
    }
}).single('media');

// Optimized file processing
const processAndSaveFile = async (file) => {
    const isImage = file.mimetype.startsWith('image/');
    const mediaType = isImage ? 'images' : 'videos';
    const uploadDir = path.join(__dirname, `../public/uploads/${mediaType}`);
    
    // Ensure directory exists
    await fs.mkdir(uploadDir, { recursive: true });
    
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const filename = `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`;
    const filepath = path.join(uploadDir, filename);
    
    if (isImage) {
        // Optimize images with sharp
        await sharp(file.buffer)
            .resize(1200, 1200, { 
                fit: 'inside',
                withoutEnlargement: true 
            })
            .jpeg({ quality: 85 })
            .toFile(filepath);
    } else {
        // Save video as-is
        await fs.writeFile(filepath, file.buffer);
    }
    
    return `/uploads/${mediaType}/${filename}`;
};

// Create a new post (optimized)
exports.createPost = (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        
        try {
            const { content } = req.body;
            
            if (!content?.trim() && !req.file) {
                return res.status(400).json({ error: 'Post must have content or media' });
            }
            
            let mediaUrl = null;
            let mediaType = null;
            
            // Process file if uploaded
            if (req.file) {
                mediaUrl = await processAndSaveFile(req.file);
                mediaType = req.file.mimetype.startsWith('image/') ? 'image' : 'video';
            }
            
            // Single query to insert post and get user info
            const result = await query(`
                WITH new_post AS (
                    INSERT INTO posts (user_id, content, media_url, media_type, created_at) 
                    VALUES ($1, $2, $3, $4, NOW()) 
                    RETURNING *
                )
                SELECT np.*, u.username, u.avatar
                FROM new_post np
                JOIN users u ON np.user_id = u.id
            `, [req.user.id, content || '', mediaUrl, mediaType]);
            
            res.status(201).json(result.rows[0]);
        } catch (err) {
            console.error('Error creating post:', err);
            res.status(500).json({ error: 'Server Error' });
        }
    });
};

// Optimized get posts with pagination and caching
exports.getPosts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const offset = (page - 1) * limit;
        
        const result = await query(`
            SELECT 
                p.id, p.user_id, p.content, p.media_url, p.media_type, p.created_at,
                u.username, u.avatar,
                COALESCE(l.likes_count, 0) as likes_count,
                COALESCE(l.user_liked, false) as user_liked,
                COALESCE(c.comments, '[]'::json) as comments
            FROM posts p
            JOIN users u ON p.user_id = u.id
            LEFT JOIN (
                SELECT 
                    post_id,
                    COUNT(*) as likes_count,
                    BOOL_OR(user_id = $1) as user_liked
                FROM likes 
                GROUP BY post_id
            ) l ON p.id = l.post_id
            LEFT JOIN (
                SELECT 
                    post_id,
                    json_agg(
                        json_build_object(
                            'id', c.id,
                            'content', c.content,
                            'created_at', c.created_at,
                            'username', cu.username,
                            'avatar', cu.avatar
                        ) ORDER BY c.created_at DESC
                    ) as comments
                FROM comments c
                JOIN users cu ON c.user_id = cu.id
                GROUP BY post_id
            ) c ON p.id = c.post_id
            WHERE (
                p.user_id = $1 OR
                (u.is_private = false) OR
                (u.is_private = true AND EXISTS(
                    SELECT 1 FROM follows f 
                    WHERE f.follower_id = $1 AND f.following_id = p.user_id
                ))
            )
            ORDER BY p.created_at DESC
            LIMIT $2 OFFSET $3
        `, [req.user.id, limit, offset]);
        
        res.json({
            posts: result.rows,
            pagination: {
                page,
                limit,
                hasMore: result.rows.length === limit
            }
        });
    } catch (err) {
        console.error('Error fetching posts:', err);
        res.status(500).json({ error: 'Server Error' });
    }
};

// Optimized toggle like with upsert
exports.toggleLike = async (req, res) => {
    try {
        const result = await query(`
            WITH like_toggle AS (
                INSERT INTO likes (user_id, post_id, created_at)
                VALUES ($1, $2, NOW())
                ON CONFLICT (user_id, post_id) 
                DO DELETE
                RETURNING user_id
            )
            SELECT 
                CASE WHEN COUNT(*) > 0 THEN true ELSE false END as liked,
                (SELECT COUNT(*) FROM likes WHERE post_id = $2) as likes_count
            FROM like_toggle
        `, [req.user.id, req.params.id]);
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error toggling like:', err);
        res.status(500).json({ error: 'Server Error' });
    }
};

// Optimized delete post with transaction
exports.deletePost = async (req, res) => {
    try {
        await transaction(async (client) => {
            // Check ownership and get media info
            const postResult = await client.query(
                'SELECT media_url FROM posts WHERE id = $1 AND user_id = $2',
                [req.params.id, req.user.id]
            );
            
            if (postResult.rows.length === 0) {
                throw new Error('Not authorized to delete this post');
            }
            
            const post = postResult.rows[0];
            
            // Delete post (cascades to likes and comments)
            await client.query('DELETE FROM posts WHERE id = $1', [req.params.id]);
            
            // Delete media file if exists
            if (post.media_url) {
                const filePath = path.join(__dirname, '../public', post.media_url);
                try {
                    await fs.unlink(filePath);
                } catch (err) {
                    console.warn('Could not delete media file:', err.message);
                }
            }
        });
        
        res.json({ success: true });
    } catch (err) {
        console.error('Error deleting post:', err);
        res.status(err.message.includes('Not authorized') ? 403 : 500)
           .json({ error: err.message || 'Server Error' });
    }
};

// Get single post (optimized)
exports.getPost = async (req, res) => {
    try {
        const result = await query(`
            SELECT 
                p.*, u.username, u.avatar,
                COALESCE(l.likes_count, 0) as likes_count,
                COALESCE(l.user_liked, false) as user_liked,
                COALESCE(c.comments, '[]'::json) as comments
            FROM posts p
            JOIN users u ON p.user_id = u.id
            LEFT JOIN (
                SELECT 
                    post_id,
                    COUNT(*) as likes_count,
                    BOOL_OR(user_id = $1) as user_liked
                FROM likes 
                WHERE post_id = $2
                GROUP BY post_id
            ) l ON p.id = l.post_id
            LEFT JOIN (
                SELECT 
                    post_id,
                    json_agg(
                        json_build_object(
                            'id', c.id,
                            'content', c.content,
                            'created_at', c.created_at,
                            'username', cu.username,
                            'avatar', cu.avatar
                        ) ORDER BY c.created_at DESC
                    ) as comments
                FROM comments c
                JOIN users cu ON c.user_id = cu.id
                WHERE post_id = $2
                GROUP BY post_id
            ) c ON p.id = c.post_id
            WHERE p.id = $2 AND (
                p.user_id = $1 OR
                (u.is_private = false) OR
                (u.is_private = true AND EXISTS(
                    SELECT 1 FROM follows f 
                    WHERE f.follower_id = $1 AND f.following_id = p.user_id
                ))
            )
        `, [req.user.id, req.params.id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error fetching post:', err);
        res.status(500).json({ error: 'Server Error' });
    }
};

// Update post (optimized)
exports.updatePost = async (req, res) => {
    try {
        const { content } = req.body;
        
        if (!content?.trim()) {
            return res.status(400).json({ error: 'Post content cannot be empty' });
        }
        
        const result = await query(`
            UPDATE posts 
            SET content = $1 
            WHERE id = $2 AND user_id = $3
            RETURNING p.*, u.username, u.avatar
            FROM posts p
            JOIN users u ON p.user_id = u.id
            WHERE p.id = $2
        `, [content, req.params.id, req.user.id]);
        
        if (result.rows.length === 0) {
            return res.status(403).json({ error: 'Not authorized to update this post' });
        }
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error updating post:', err);
        res.status(500).json({ error: 'Server Error' });
    }
};