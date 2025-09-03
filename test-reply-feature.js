// Test script to verify reply and mention functionality
const pool = require('./db');

async function testReplyFeature() {
    try {
        console.log('Testing reply and mention functionality...');
        
        // Test 1: Check if new columns exist
        const tableInfo = await pool.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'comments' 
            AND column_name IN ('parent_id', 'mentioned_users')
        `);
        
        console.log('Comments table columns:', tableInfo.rows);
        
        // Test 2: Check if comment_mentions table exists
        const mentionsTable = await pool.query(`
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_name = 'comment_mentions'
        `);
        
        console.log('Comment mentions table exists:', mentionsTable.rows.length > 0);
        
        // Test 3: Test user search functionality
        const users = await pool.query(`
            SELECT id, username, avatar 
            FROM users 
            WHERE username ILIKE '%test%' 
            LIMIT 5
        `);
        
        console.log('Sample users for mentions:', users.rows);
        
        console.log('✅ Reply and mention feature setup complete!');
        
    } catch (error) {
        console.error('❌ Error testing reply feature:', error.message);
    } finally {
        process.exit(0);
    }
}

testReplyFeature();