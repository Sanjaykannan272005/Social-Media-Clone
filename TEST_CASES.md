# Test Cases for Social Media Application

## 1. User Authentication Test Cases

### 1.1 User Registration Tests

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_REG_001 | Valid User Registration | 1. Navigate to /register<br>2. Enter valid username, email, password<br>3. Click Register | User registered successfully and redirected to dashboard | username: "testuser", email: "test@example.com", password: "password123" |
| TC_REG_002 | Registration with Existing Email | 1. Navigate to /register<br>2. Enter existing email<br>3. Click Register | Error: "Email or username already exists" | email: existing email from database |
| TC_REG_003 | Registration with Existing Username | 1. Navigate to /register<br>2. Enter existing username<br>3. Click Register | Error: "Email or username already exists" | username: existing username from database |
| TC_REG_004 | Registration with Empty Fields | 1. Navigate to /register<br>2. Leave fields empty<br>3. Click Register | Error: "All fields are required" | All fields empty |
| TC_REG_005 | Registration with Invalid Email Format | 1. Navigate to /register<br>2. Enter invalid email format<br>3. Click Register | Client-side validation error | email: "invalid-email" |

### 1.2 User Login Tests

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_LOGIN_001 | Valid User Login | 1. Navigate to /login<br>2. Enter valid credentials<br>3. Click Login | User logged in and redirected to dashboard | Valid username/password |
| TC_LOGIN_002 | Invalid Username | 1. Navigate to /login<br>2. Enter invalid username<br>3. Click Login | Error: "Invalid credentials" | username: "nonexistent" |
| TC_LOGIN_003 | Invalid Password | 1. Navigate to /login<br>2. Enter valid username, wrong password<br>3. Click Login | Error: "Invalid credentials" | Wrong password |
| TC_LOGIN_004 | Empty Credentials | 1. Navigate to /login<br>2. Leave fields empty<br>3. Click Login | Client-side validation error | Empty fields |
| TC_LOGIN_005 | Session Persistence | 1. Login successfully<br>2. Close browser<br>3. Reopen and navigate to site | User remains logged in | Valid credentials |

### 1.3 User Logout Tests

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_LOGOUT_001 | Successful Logout | 1. Login as user<br>2. Click logout<br>3. Try accessing protected route | User logged out, redirected to login | N/A |

## 2. Post Management Test Cases

### 2.1 Create Post Tests

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_POST_001 | Create Text Post | 1. Login as user<br>2. Navigate to dashboard<br>3. Enter text content<br>4. Click Post | Post created successfully | content: "This is a test post" |
| TC_POST_002 | Create Post with Image | 1. Login as user<br>2. Upload image file<br>3. Add text content<br>4. Click Post | Post with image created | Image file + text |
| TC_POST_003 | Create Post with Video | 1. Login as user<br>2. Upload video file<br>3. Add text content<br>4. Click Post | Post with video created | Video file + text |
| TC_POST_004 | Create Post with Only Media | 1. Login as user<br>2. Upload media file only<br>3. Click Post | Post created with media only | Image/video file only |
| TC_POST_005 | Create Empty Post | 1. Login as user<br>2. Leave content empty<br>3. Click Post | Error: "Post must have content or media" | Empty content |
| TC_POST_006 | Upload Invalid File Type | 1. Login as user<br>2. Try uploading .txt file<br>3. Click Post | Error: "Only images and videos are allowed" | .txt file |
| TC_POST_007 | Upload Large File | 1. Login as user<br>2. Upload file > 50MB<br>3. Click Post | Error: File size limit exceeded | Large file |

### 2.2 View Posts Tests

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_VIEW_001 | View Feed Posts | 1. Login as user<br>2. Navigate to dashboard | Display posts from followed users and public posts | N/A |
| TC_VIEW_002 | View Specific Post | 1. Login as user<br>2. Click on specific post | Display post details with comments | Post ID |
| TC_VIEW_003 | View Private User Posts | 1. Login as user<br>2. Try viewing private user's posts without following | Posts not visible | Private user ID |
| TC_VIEW_004 | View Own Posts | 1. Login as user<br>2. Navigate to profile | Display all user's posts | N/A |

### 2.3 Update Post Tests

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_UPDATE_001 | Update Own Post | 1. Login as user<br>2. Edit own post content<br>3. Save changes | Post updated successfully | New content |
| TC_UPDATE_002 | Update Other User's Post | 1. Login as user<br>2. Try editing another user's post | Error: "Not authorized to update this post" | Other user's post ID |
| TC_UPDATE_003 | Update Post with Empty Content | 1. Login as user<br>2. Clear post content<br>3. Save changes | Error: "Post content cannot be empty" | Empty content |

### 2.4 Delete Post Tests

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_DELETE_001 | Delete Own Post | 1. Login as user<br>2. Delete own post | Post deleted successfully | Own post ID |
| TC_DELETE_002 | Delete Other User's Post | 1. Login as user<br>2. Try deleting another user's post | Error: "Not authorized to delete this post" | Other user's post ID |
| TC_DELETE_003 | Delete Post with Media | 1. Login as user<br>2. Delete post with media<br>3. Check file system | Post and media file deleted | Post with media |

## 3. Like System Test Cases

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_LIKE_001 | Like a Post | 1. Login as user<br>2. Click like on post | Post liked, like count increased | Post ID |
| TC_LIKE_002 | Unlike a Post | 1. Login as user<br>2. Click unlike on liked post | Post unliked, like count decreased | Liked post ID |
| TC_LIKE_003 | Like Own Post | 1. Login as user<br>2. Like own post | Post liked successfully | Own post ID |
| TC_LIKE_004 | Multiple Users Like Same Post | 1. Multiple users like same post | Like count reflects all likes | Post ID |

## 4. Comment System Test Cases

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_COMMENT_001 | Add Comment to Post | 1. Login as user<br>2. Add comment to post | Comment added successfully | comment: "Great post!" |
| TC_COMMENT_002 | Add Empty Comment | 1. Login as user<br>2. Try adding empty comment | Error or validation message | Empty comment |
| TC_COMMENT_003 | View Comments on Post | 1. Login as user<br>2. View post with comments | All comments displayed | Post with comments |
| TC_COMMENT_004 | Delete Own Comment | 1. Login as user<br>2. Delete own comment | Comment deleted successfully | Own comment ID |

## 5. Follow System Test Cases

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_FOLLOW_001 | Follow Public User | 1. Login as user<br>2. Follow public user | User followed successfully | Public user ID |
| TC_FOLLOW_002 | Follow Private User | 1. Login as user<br>2. Send follow request to private user | Follow request sent | Private user ID |
| TC_FOLLOW_003 | Unfollow User | 1. Login as user<br>2. Unfollow followed user | User unfollowed successfully | Followed user ID |
| TC_FOLLOW_004 | Follow Self | 1. Login as user<br>2. Try following own profile | Error or prevented | Own user ID |
| TC_FOLLOW_005 | View Followers List | 1. Login as user<br>2. View followers list | Display all followers | N/A |
| TC_FOLLOW_006 | View Following List | 1. Login as user<br>2. View following list | Display all following users | N/A |

## 6. Messaging System Test Cases

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_MSG_001 | Send Message to Followed User | 1. Login as user<br>2. Send message to followed user | Message sent successfully | message: "Hello!" |
| TC_MSG_002 | Receive Message | 1. User A sends message to User B<br>2. User B checks messages | Message received and displayed | N/A |
| TC_MSG_003 | View Message History | 1. Login as user<br>2. View conversation history | All messages in chronological order | N/A |
| TC_MSG_004 | Send Empty Message | 1. Login as user<br>2. Try sending empty message | Error or validation message | Empty message |
| TC_MSG_005 | Real-time Message Delivery | 1. Two users online<br>2. Send message | Message appears instantly | N/A |

## 7. Profile Management Test Cases

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_PROFILE_001 | View Own Profile | 1. Login as user<br>2. Navigate to profile | Display user's profile information | N/A |
| TC_PROFILE_002 | View Other User's Profile | 1. Login as user<br>2. Visit another user's profile | Display public profile information | Other user's username |
| TC_PROFILE_003 | Update Profile Information | 1. Login as user<br>2. Update bio, avatar, etc. | Profile updated successfully | New bio, avatar |
| TC_PROFILE_004 | Upload Profile Avatar | 1. Login as user<br>2. Upload new avatar image | Avatar updated successfully | Image file |
| TC_PROFILE_005 | Set Account to Private | 1. Login as user<br>2. Change account to private | Account privacy updated | Privacy setting |

## 8. Search Functionality Test Cases

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_SEARCH_001 | Search Users by Username | 1. Login as user<br>2. Search for username | Matching users displayed | username: "test" |
| TC_SEARCH_002 | Search Non-existent User | 1. Login as user<br>2. Search for non-existent user | No results found message | username: "nonexistent" |
| TC_SEARCH_003 | Search with Empty Query | 1. Login as user<br>2. Search with empty query | All users or no results | Empty string |

## 9. Notification System Test Cases

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_NOTIF_001 | Receive Like Notification | 1. User A likes User B's post<br>2. User B checks notifications | Like notification displayed | N/A |
| TC_NOTIF_002 | Receive Follow Notification | 1. User A follows User B<br>2. User B checks notifications | Follow notification displayed | N/A |
| TC_NOTIF_003 | Receive Comment Notification | 1. User A comments on User B's post<br>2. User B checks notifications | Comment notification displayed | N/A |
| TC_NOTIF_004 | Mark Notification as Read | 1. Login as user<br>2. Mark notification as read | Notification marked as read | Notification ID |

## 10. Security Test Cases

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_SEC_001 | Access Protected Route Without Login | 1. Navigate to /dashboard without login | Redirected to login page | N/A |
| TC_SEC_002 | SQL Injection in Login | 1. Enter SQL injection in login form | Login fails, no database compromise | username: "'; DROP TABLE users; --" |
| TC_SEC_003 | XSS in Post Content | 1. Create post with script tag | Script sanitized or escaped | content: "<script>alert('xss')</script>" |
| TC_SEC_004 | CSRF Protection | 1. Try making requests without proper tokens | Request rejected | N/A |
| TC_SEC_005 | Session Hijacking Prevention | 1. Try using another user's session | Access denied | Invalid session ID |

## 11. Performance Test Cases

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_PERF_001 | Load 100 Posts | 1. Login as user<br>2. Load feed with 100+ posts | Page loads within acceptable time | N/A |
| TC_PERF_002 | Multiple Concurrent Users | 1. 50 users login simultaneously | All users can login successfully | 50 user accounts |
| TC_PERF_003 | Large File Upload | 1. Upload maximum allowed file size | Upload completes successfully | 50MB file |
| TC_PERF_004 | Database Query Performance | 1. Execute complex queries (feed generation) | Queries complete within 2 seconds | N/A |

## 12. Socket.IO Real-time Features Test Cases

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_SOCKET_001 | Real-time Message Delivery | 1. Two users online<br>2. Send message | Message appears instantly | N/A |
| TC_SOCKET_002 | User Online Status | 1. User comes online<br>2. Check status in contacts | Status shows as online | N/A |
| TC_SOCKET_003 | Typing Indicator | 1. User starts typing<br>2. Check recipient's view | Typing indicator appears | N/A |
| TC_SOCKET_004 | Message Read Receipt | 1. Send message<br>2. Recipient reads message | Read receipt sent to sender | N/A |
| TC_SOCKET_005 | Connection Handling | 1. Disconnect internet<br>2. Reconnect | Socket reconnects automatically | N/A |

## 13. Mobile Responsiveness Test Cases

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_MOBILE_001 | Mobile Login | 1. Access site on mobile<br>2. Login | Login form responsive and functional | Mobile device |
| TC_MOBILE_002 | Mobile Post Creation | 1. Create post on mobile | Post creation works properly | Mobile device |
| TC_MOBILE_003 | Mobile Image Upload | 1. Upload image from mobile | Image upload works | Mobile device |
| TC_MOBILE_004 | Mobile Navigation | 1. Navigate through app on mobile | All features accessible | Mobile device |

## 14. Error Handling Test Cases

| Test Case ID | Test Case Name | Test Steps | Expected Result | Test Data |
|--------------|----------------|------------|-----------------|-----------|
| TC_ERROR_001 | Database Connection Error | 1. Disconnect database<br>2. Try any operation | Graceful error message | N/A |
| TC_ERROR_002 | File System Error | 1. Remove upload directory<br>2. Try uploading file | Appropriate error message | N/A |
| TC_ERROR_003 | Invalid Route Access | 1. Navigate to non-existent route | 404 error page | /invalid-route |
| TC_ERROR_004 | Server Overload | 1. Send many concurrent requests | Server handles gracefully | High load |

## Test Environment Setup

### Prerequisites:
1. Node.js installed
2. PostgreSQL database running
3. All dependencies installed (`npm install`)
4. Environment variables configured
5. Database tables created using database.sql

### Test Data Setup:
1. Create test users with different roles
2. Create sample posts with various content types
3. Set up follow relationships
4. Create sample messages and notifications

### Testing Tools Recommended:
1. **Manual Testing**: Browser-based testing
2. **API Testing**: Postman or similar
3. **Automated Testing**: Jest + Supertest
4. **Load Testing**: Artillery or similar
5. **Security Testing**: OWASP ZAP

### Test Execution Priority:
1. **High Priority**: Authentication, Core CRUD operations
2. **Medium Priority**: Social features (follow, like, comment)
3. **Low Priority**: Performance, Edge cases

### Bug Reporting Format:
- **Bug ID**: Unique identifier
- **Test Case ID**: Related test case
- **Severity**: Critical/High/Medium/Low
- **Steps to Reproduce**: Detailed steps
- **Expected Result**: What should happen
- **Actual Result**: What actually happened
- **Environment**: Browser, OS, etc.