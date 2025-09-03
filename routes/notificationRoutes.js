const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get notifications
router.get('/', async (req, res) => {
    try {
        const user_id = req.session.user.id;
        
        const notifications = await pool.query(`
            SELECT n.*, u.username, u.avatar 
            FROM notifications n
            JOIN users u ON n.sender_id = u.id
            WHERE n.user_id = $1
            ORDER BY n.created_at DESC
            LIMIT 50
        `, [user_id]);

        res.json({ notifications: notifications.rows });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get follow requests
router.get('/follow-requests', async (req, res) => {
    try {
        const user_id = req.session.user.id;
        
        const requests = await pool.query(`
            SELECT fr.*, u.username, u.avatar 
            FROM follow_requests fr
            JOIN users u ON fr.requester_id = u.id
            WHERE fr.requested_id = $1 AND fr.status = 'pending'
            ORDER BY fr.created_at DESC
        `, [user_id]);

        res.json({ requests: requests.rows });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Mark notifications as read
router.post('/read', async (req, res) => {
    try {
        const user_id = req.session.user.id;
        await pool.query('UPDATE notifications SET is_read = true WHERE user_id = $1', [user_id]);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;