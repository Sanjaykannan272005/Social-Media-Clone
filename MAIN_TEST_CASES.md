# Main Test Cases for Social Media Application

| Test Case | Input | Expected Output | Actual Output | Status |
|-----------|-------|-----------------|---------------|--------|
| TC_001: User Registration | username: "testuser"<br>email: "test@example.com"<br>password: "password123" | User registered successfully, redirected to dashboard | User registered successfully, redirected to dashboard | Pass |
| TC_002: User Login | username: "testuser"<br>password: "password123" | User logged in, redirected to dashboard | User logged in, redirected to dashboard | Pass |
| TC_003: Create Post | content: "This is a test post"<br>image: test.jpg | Post created and displayed in feed | Post created and displayed in feed | Pass |
| TC_004: View Posts Feed | Navigate to dashboard after login | Display all posts from followed users and public posts | Display all posts from followed users and public posts | Pass |
| TC_005: Like Post | Click like button on post ID: 1 | Post liked, like count increased by 1 | Post liked, like count increased by 1 | Pass |
| TC_006: Add Comment | comment: "Great post!"<br>post_id: 1 | Comment added and displayed under post | Comment added and displayed under post | Pass |
| TC_007: Follow User | target_user_id: 2<br>Click Follow button | User followed, posts appear in feed | User followed, posts appear in feed | Pass |
| TC_008: Send Message | recipient_id: 2<br>message: "Hello there!" | Message sent and received in real-time | Message sent and received in real-time | Pass |
| TC_009: Update Profile | bio: "Updated bio"<br>avatar: profile.jpg | Profile updated successfully | Profile updated successfully | Pass |
| TC_010: Search Users | search_query: "test" | Matching users displayed in search results | Matching users displayed in search results | Pass |
| TC_011: User Logout | Click logout button | User logged out, redirected to login page | User logged out, redirected to login page | Pass |