const pool = require('../db');

exports.getComments = async (req, res) => {
    try {
        const { postId } = req.params;
        
        // Get comments with replies and mentioned users
        const commentsQuery = await pool.query(
            `SELECT c.*, u.username, u.avatar,
                    CASE WHEN c.parent_id IS NOT NULL THEN 
                        (SELECT username FROM users WHERE id = (SELECT user_id FROM comments WHERE id = c.parent_id))
                    END as reply_to_username
            FROM comments c
            JOIN users u ON c.user_id = u.id
            WHERE c.post_id = $1
            ORDER BY COALESCE(c.parent_id, c.id), c.created_at ASC`,
            [postId]
        );
        
        // Get mentions for each comment
        const comments = await Promise.all(commentsQuery.rows.map(async (comment) => {
            const mentionsQuery = await pool.query(
                `SELECT u.id, u.username FROM comment_mentions cm
                JOIN users u ON cm.mentioned_user_id = u.id
                WHERE cm.comment_id = $1`,
                [comment.id]
            );
            return { ...comment, mentions: mentionsQuery.rows };
        }));
        
        res.json(comments);
    } catch (err) {
        console.error('Error getting comments:', err);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
};

exports.createComment = async (req, res) => {
    try {
        const { content, postId, parentId, mentionedUsers } = req.body;
        
        if (!content || !content.trim()) {
            return res.status(400).json({ error: 'Comment content cannot be empty' });
        }
        
        const client = await pool.connect();
        try {
            await client.query('BEGIN');
            
            // Insert comment
            const result = await client.query(
                'INSERT INTO comments (user_id, post_id, content, parent_id) VALUES ($1, $2, $3, $4) RETURNING *',
                [req.user.id, postId, content, parentId || null]
            );
            
            const commentId = result.rows[0].id;
            
            // Insert mentions if any
            if (mentionedUsers && mentionedUsers.length > 0) {
                for (const userId of mentionedUsers) {
                    await client.query(
                        'INSERT INTO comment_mentions (comment_id, mentioned_user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
                        [commentId, userId]
                    );
                }
            }
            
            await client.query('COMMIT');
            
            // Get user info and reply info
            const userResult = await pool.query(
                'SELECT username, avatar FROM users WHERE id = $1',
                [req.user.id]
            );
            
            let replyToUsername = null;
            if (parentId) {
                const replyResult = await pool.query(
                    'SELECT u.username FROM users u JOIN comments c ON u.id = c.user_id WHERE c.id = $1',
                    [parentId]
                );
                replyToUsername = replyResult.rows[0]?.username;
            }
            
            const newComment = {
                ...result.rows[0],
                username: userResult.rows[0].username,
                avatar: userResult.rows[0].avatar,
                reply_to_username: replyToUsername,
                mentions: mentionedUsers || []
            };
            
            res.status(201).json(newComment);
        } catch (err) {
            await client.query('ROLLBACK');
            throw err;
        } finally {
            client.release();
        }
    } catch (err) {
        console.error('Error creating comment:', err);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
};

exports.deleteComment = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Check if comment exists and belongs to user
        const commentCheck = await pool.query(
            'SELECT * FROM comments WHERE id = $1 AND user_id = $2',
            [id, req.user.id]
        );
        
        if (commentCheck.rows.length === 0) {
            return res.status(403).json({ error: 'Not authorized to delete this comment' });
        }
        
        // Delete comment
        await pool.query('DELETE FROM comments WHERE id = $1', [id]);
        
        res.json({ message: 'Comment deleted successfully' });
    } catch (err) {
        console.error('Error deleting comment:', err);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
};

exports.searchUsers = async (req, res) => {
    try {
        const { query } = req.query;
        
        if (!query || query.length < 2) {
            return res.json([]);
        }
        
        const users = await pool.query(
            'SELECT id, username, avatar FROM users WHERE username ILIKE $1 LIMIT 10',
            [`%${query}%`]
        );
        
        res.json(users.rows);
    } catch (err) {
        console.error('Error searching users:', err);
        res.status(500).json({ error: 'Server Error' });
    }
};