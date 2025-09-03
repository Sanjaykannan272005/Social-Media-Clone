# DATA FLOW DIAGRAM - LEVEL 1
## Social Media Platform

```
                                    SOCIAL MEDIA PLATFORM - LEVEL 1 DFD

    [USER]                                                                    [ADMIN]
       |                                                                         |
       | Login/Register                                                          | System Management
       | Credentials                                                             |
       |                                                                         |
       v                                                                         v
   ┌─────────────────┐     User Data      ┌──────────────┐              ┌─────────────────┐
   │   1.0 USER      │◄──────────────────►│  D1: USERS   │              │   6.0 ADMIN     │
   │ AUTHENTICATION  │                    │   DATABASE   │              │   MANAGEMENT    │
   │    PROCESS      │                    └──────────────┘              │    PROCESS      │
   └─────────────────┘                                                  └─────────────────┘
           │                                                                     │
           | Auth Status                                                         | System Reports
           |                                                                     |
           v                                                                     v
    [USER DASHBOARD]                                                      [ADMIN DASHBOARD]
           │
           | Post Content
           | Media Files
           |
           v
   ┌─────────────────┐     Post Data      ┌──────────────┐
   │   2.0 POST      │◄──────────────────►│  D2: POSTS   │
   │  MANAGEMENT     │                    │   DATABASE   │
   │    PROCESS      │                    └──────────────┘
   └─────────────────┘                           │
           │                                     │ Post Feed
           | Post Updates                        │
           |                                     v
           |                            ┌──────────────┐
           |                            │  D3: LIKES   │
           |                            │   DATABASE   │
           |                            └──────────────┘
           |
           | Private Messages
           |
           v
   ┌─────────────────┐   Message Data    ┌──────────────┐
   │   3.0 REAL-TIME │◄──────────────────►│ D4: MESSAGES │
   │   MESSAGING     │                    │   DATABASE   │
   │    PROCESS      │                    └──────────────┘
   └─────────────────┘
           │
           | Real-time Updates
           |
           v
    [SOCKET.IO CONNECTION]
           │
           | Follow/Unfollow
           | Block Actions
           |
           v
   ┌─────────────────┐  Relationship     ┌──────────────┐
   │   4.0 SOCIAL    │◄─────Data────────►│ D5: FOLLOWERS│
   │   NETWORK       │                    │   DATABASE   │
   │   MANAGEMENT    │                    └──────────────┘
   └─────────────────┘                           │
           │                                     │
           |                                     v
           |                            ┌──────────────┐
           |                            │ D6: BLOCKED  │
           |                            │    USERS     │
           |                            │   DATABASE   │
           |                            └──────────────┘
           |
           | Media Upload
           |
           v
   ┌─────────────────┐    File Data      ┌──────────────┐
   │   5.0 MEDIA     │◄──────────────────►│ D7: MEDIA    │
   │   UPLOAD        │                    │    FILES     │
   │   PROCESS       │                    │   STORAGE    │
   └─────────────────┘                    └──────────────┘
           │
           | Upload Status
           |
           v
    [FILE SYSTEM]


                              DATA FLOW LEGEND
    
    External Entities:     [ENTITY]
    Processes:            ┌──────────────┐
                          │   PROCESS    │
                          └──────────────┘
    Data Stores:          ┌──────────────┐
                          │ D#: DATABASE │
                          └──────────────┘
    Data Flows:           ────────────────►


                            PROCESS DESCRIPTIONS

1.0 USER AUTHENTICATION PROCESS
   - Validates user credentials using bcrypt password hashing
   - Manages user sessions with secure session storage
   - Handles registration, login, and logout operations

2.0 POST MANAGEMENT PROCESS
   - Creates, edits, and deletes user posts with encryption
   - Manages likes, comments, and post interactions
   - Implements content privacy controls and visibility settings

3.0 REAL-TIME MESSAGING PROCESS
   - Handles private messaging with end-to-end encryption
   - Manages real-time communication using Socket.io
   - Tracks message delivery status and user presence

4.0 SOCIAL NETWORK MANAGEMENT PROCESS
   - Manages follow/unfollow relationships between users
   - Handles user blocking and privacy controls
   - Processes friend requests and social interactions

5.0 MEDIA UPLOAD PROCESS
   - Validates and processes file uploads (images, videos)
   - Manages avatar, cover photo, and post media storage
   - Implements secure file handling with access controls

6.0 ADMIN MANAGEMENT PROCESS
   - Provides system administration and monitoring capabilities
   - Manages user accounts and content moderation
   - Generates system reports and analytics


                              DATA STORES

D1: USERS DATABASE - User profiles, authentication data, preferences
D2: POSTS DATABASE - Post content (encrypted), metadata, interactions
D3: LIKES DATABASE - Like relationships and interaction timestamps
D4: MESSAGES DATABASE - Encrypted private messages and delivery status
D5: FOLLOWERS DATABASE - Follow relationships and social connections
D6: BLOCKED USERS DATABASE - User blocking relationships and privacy data
D7: MEDIA FILES STORAGE - Image/video files with organized structure


                            EXTERNAL ENTITIES

USER - Individuals who interact with the social media platform
ADMIN - System administrators who manage the platform
FILE SYSTEM - External storage for media files and uploads
SOCKET.IO CONNECTION - Real-time communication interface
USER DASHBOARD - Main user interface for platform interaction
ADMIN DASHBOARD - Administrative interface for system management
```

This Level 1 DFD illustrates the major processes and data flows in the social media platform, showing how users interact with the system through authentication, content management, messaging, social networking, and media upload processes while maintaining security and privacy standards.