# DATA FLOW DIAGRAM - LEVEL 1
## Social Media Platform

### OVERVIEW
This Level 1 Data Flow Diagram illustrates the major processes, data stores, and external entities in the social media platform system, showing how data flows between different components.

### EXTERNAL ENTITIES
- **User**: Individuals who interact with the social media platform
- **Admin**: System administrators who manage the platform
- **File System**: External storage for media files and uploads

### MAJOR PROCESSES

#### 1.0 USER AUTHENTICATION PROCESS
**Inputs:**
- Login credentials (username/email, password)
- Registration data (username, email, password, profile info)

**Outputs:**
- Authentication status
- User session data
- Error messages

**Data Stores:**
- D1: Users Database

**Description:**
Handles user registration, login, logout, and session management with bcrypt password hashing and secure session storage.

#### 2.0 POST MANAGEMENT PROCESS
**Inputs:**
- Post content (text, media)
- Post interactions (likes, comments)
- User authentication data

**Outputs:**
- Created posts
- Post feed data
- Interaction confirmations
- Encrypted post content

**Data Stores:**
- D2: Posts Database
- D3: Comments Database
- D4: Likes Database

**Description:**
Manages post creation, editing, deletion, and user interactions with content encryption using CryptoJS.

#### 3.0 REAL-TIME MESSAGING PROCESS
**Inputs:**
- Private messages
- User online status
- Typing indicators
- Message read receipts

**Outputs:**
- Delivered messages
- Message status updates
- User presence information
- Encrypted message content

**Data Stores:**
- D5: Messages Database
- D6: User Sessions

**Description:**
Handles real-time communication using Socket.io with end-to-end message encryption and delivery tracking.

#### 4.0 SOCIAL NETWORK MANAGEMENT PROCESS
**Inputs:**
- Follow/unfollow requests
- Block/unblock actions
- Friend requests
- Privacy settings

**Outputs:**
- Updated relationships
- Follower notifications
- Privacy confirmations
- Relationship status

**Data Stores:**
- D7: Followers Database
- D8: Blocked Users Database

**Description:**
Manages user relationships, privacy controls, and social networking features.

#### 5.0 MEDIA UPLOAD PROCESS
**Inputs:**
- Image/video files
- Avatar uploads
- Cover photo uploads
- Chat media files

**Outputs:**
- Stored media files
- File validation results
- Media URLs
- Upload confirmations

**Data Stores:**
- D9: Media Files Storage
- D10: File Metadata Database

**Description:**
Handles secure file uploads with validation, storage organization, and access control using Multer.

#### 6.0 NOTIFICATION SYSTEM PROCESS
**Inputs:**
- User interactions (likes, comments, follows)
- Message notifications
- System alerts

**Outputs:**
- Real-time notifications
- Notification history
- Alert preferences
- Push notifications

**Data Stores:**
- D11: Notifications Database
- D12: User Preferences

**Description:**
Manages real-time notifications and user alert preferences with Socket.io integration.

### DATA STORES

**D1: Users Database**
- User profiles, authentication data, preferences
- Encrypted passwords, session information

**D2: Posts Database**
- Post content (encrypted), metadata, timestamps
- Post visibility settings, media references

**D3: Comments Database**
- Comment content, user references, post associations
- Comment timestamps and interaction data

**D4: Likes Database**
- Like relationships between users and posts
- Interaction timestamps and user references

**D5: Messages Database**
- Encrypted private messages, sender/recipient data
- Message status, timestamps, delivery confirmations

**D6: User Sessions**
- Active user sessions, authentication tokens
- Session expiration, user presence data

**D7: Followers Database**
- Follow relationships, follower/following counts
- Follow request status, relationship timestamps

**D8: Blocked Users Database**
- User blocking relationships, block timestamps
- Privacy enforcement data

**D9: Media Files Storage**
- Image/video files, avatars, cover photos
- File organization by type and user

**D10: File Metadata Database**
- File information, upload timestamps, access permissions
- File validation results, storage locations

**D11: Notifications Database**
- Notification content, recipient data, read status
- Notification types, timestamps, delivery status

**D12: User Preferences**
- Privacy settings, notification preferences
- Account settings, display preferences

### DATA FLOWS

#### Authentication Flows
- User credentials → Authentication Process → User session
- Registration data → User validation → Users Database
- Session data → Authentication verification → Access control

#### Content Management Flows
- Post content → Encryption → Posts Database
- User interactions → Like/Comment processing → Interaction databases
- Media files → Upload validation → Media storage

#### Real-time Communication Flows
- Private messages → Encryption → Messages Database
- Message delivery → Socket.io → Real-time updates
- User status → Presence tracking → Session management

#### Social Network Flows
- Follow requests → Relationship processing → Followers Database
- Privacy settings → Access control → Content filtering
- Block actions → User restrictions → Blocked Users Database

#### Notification Flows
- User interactions → Notification generation → Real-time delivery
- System events → Alert processing → User notifications
- Preference updates → Notification filtering → Customized alerts

### SECURITY CONSIDERATIONS

**Data Encryption:**
- Post content encrypted using CryptoJS AES encryption
- Private messages encrypted end-to-end
- Password hashing using bcrypt with salt rounds

**Access Control:**
- Session-based authentication with secure cookies
- User permission validation for all operations
- Privacy settings enforcement at data layer

**Data Validation:**
- Input sanitization to prevent SQL injection
- File type and size validation for uploads
- XSS protection for user-generated content

### TECHNOLOGY INTEGRATION

**Database Layer:**
- PostgreSQL with Neon Tech cloud hosting
- Connection pooling for performance optimization
- SSL encryption for data transmission

**Real-time Layer:**
- Socket.io for bidirectional communication
- WebSocket connections with authentication
- Real-time event broadcasting

**File Storage:**
- Multer middleware for file handling
- Organized storage structure by file type
- Secure file serving with access control

This Level 1 DFD provides a comprehensive overview of the social media platform's data processing architecture, showing how information flows through the system while maintaining security and privacy standards.