const express = require('express');
const router = express.Router();
const pool = require('../db');

// Toggle follow/unfollow
router.post('/toggle', async (req, res) => {
    try {
        const { user_id } = req.body;
        const requester_id = req.session.user.id;

        // Check if already following
        const existingFollow = await pool.query(
            'SELECT * FROM follows WHERE follower_id = $1 AND following_id = $2',
            [requester_id, user_id]
        );

        if (existingFollow.rows.length > 0) {
            // Unfollow
            await pool.query(
                'DELETE FROM follows WHERE follower_id = $1 AND following_id = $2',
                [requester_id, user_id]
            );
            return res.json({ success: true, action: 'unfollowed' });
        }

        // Check if target user is private
        const targetUser = await pool.query('SELECT is_private FROM users WHERE id = $1', [user_id]);
        
        if (!targetUser.rows[0]?.is_private) {
            // Public account - direct follow
            await pool.query('INSERT INTO follows (follower_id, following_id) VALUES ($1, $2)', [requester_id, user_id]);
            return res.json({ success: true, action: 'followed' });
        }

        // Private account - send request
        await pool.query(
            'INSERT INTO follow_requests (requester_id, requested_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [requester_id, user_id]
        );

        // Create notification
        await pool.query(
            'INSERT INTO notifications (user_id, sender_id, type, reference_id) VALUES ($1, $2, $3, $4)',
            [user_id, requester_id, 'follow_request', requester_id]
        );

        res.json({ success: true, action: 'requested' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Accept/reject follow request
router.post('/respond', async (req, res) => {
    try {
        const { request_id, action } = req.body;
        const user_id = req.session.user.id;

        const request = await pool.query(
            'SELECT * FROM follow_requests WHERE id = $1 AND requested_id = $2',
            [request_id, user_id]
        );

        if (!request.rows.length) {
            return res.status(404).json({ error: 'Request not found' });
        }

        const { requester_id } = request.rows[0];

        if (action === 'accept') {
            await pool.query('INSERT INTO follows (follower_id, following_id) VALUES ($1, $2)', [requester_id, user_id]);
        }

        await pool.query('DELETE FROM follow_requests WHERE id = $1', [request_id]);
        await pool.query('DELETE FROM notifications WHERE reference_id = $1 AND type = $2', [requester_id, 'follow_request']);

        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;