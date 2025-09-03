# Privacy-Focused Social Media Platform

A modern, secure social media application built with Node.js, Express, and PostgreSQL, featuring real-time messaging, privacy controls, and end-to-end encryption.

## 🚀 Features

### Core Social Features
- **User Authentication** - Secure registration and login with bcrypt
- **Post Management** - Create, edit, delete posts with media support
- **Real-time Messaging** - Instant chat with Socket.IO and encryption
- **Social Interactions** - Like, comment, follow/unfollow system
- **User Profiles** - Customizable profiles with avatars and cover images

### Privacy & Security
- **Private Accounts** - Control who can see your posts and follow you
- **Follow Requests** - Approval system for private accounts
- **User Blocking** - Block unwanted users
- **Message Encryption** - End-to-end encrypted messaging with CryptoJS
- **Session Security** - Secure session management with proper cookies

### Advanced Features
- **Media Upload** - Support for images and videos with optimization
- **Search System** - Find users by username
- **Notifications** - Real-time notifications for interactions
- **Responsive Design** - Mobile-friendly interface
- **Performance Optimized** - Database indexing and query optimization

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL (Neon Tech)
- **Real-time**: Socket.IO
- **Authentication**: bcryptjs, express-session
- **File Upload**: Multer, Sharp (image optimization)
- **Security**: Helmet.js, CryptoJS
- **Frontend**: EJS, Bootstrap, Vanilla JavaScript

## 📋 Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn package manager

## ⚡ Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/social-media-platform.git
cd social-media-platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```
Edit `.env` with your database credentials:
```env
DATABASE_URL=your_postgresql_connection_string
SESSION_SECRET=your_secure_session_secret
NODE_ENV=development
```

4. **Set up the database**
```bash
# Run the SQL schema
psql -d your_database -f database.sql
```

5. **Start the application**
```bash
# Development
npm run dev

# Production
npm start
```

6. **Access the application**
Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
social-media-platform/
├── controllers/          # Route controllers
├── middleware/           # Custom middleware
├── models/              # Database models
├── public/              # Static assets
│   ├── css/            # Stylesheets
│   ├── js/             # Client-side JavaScript
│   └── uploads/        # User uploaded files
├── routes/              # API routes
├── views/               # EJS templates
├── database.sql         # Database schema
├── server.js           # Main application file
└── package.json        # Dependencies
```

## 🔧 Configuration

### Database Setup
The application uses PostgreSQL. Run the provided `database.sql` file to create all necessary tables and indexes.

### Environment Variables
```env
DATABASE_URL=postgresql://user:password@host:port/database
SESSION_SECRET=your-very-secure-secret-key
NODE_ENV=production
PORT=3000
```

### File Upload Configuration
- Maximum file size: 10MB
- Supported formats: Images (JPEG, PNG, GIF), Videos (MP4, WebM, MOV)
- Images are automatically optimized using Sharp

## 🔐 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **Session Security**: HTTP-only cookies with CSRF protection
- **Input Validation**: Server-side validation for all inputs
- **SQL Injection Prevention**: Parameterized queries
- **XSS Protection**: Input sanitization and CSP headers
- **Rate Limiting**: Protection against brute force attacks

## 📱 API Endpoints

### Authentication
- `POST /register` - User registration
- `POST /login` - User login
- `GET /logout` - User logout

### Posts
- `GET /api/posts` - Get user feed
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Toggle like

### Social Features
- `POST /api/follow/toggle` - Follow/unfollow user
- `GET /api/users/search` - Search users
- `POST /api/comments` - Add comment
- `POST /api/chat/send` - Send message

## 🧪 Testing

Run the test cases:
```bash
npm test
```

The application includes comprehensive test cases covering:
- User authentication
- Post management
- Social interactions
- Real-time messaging
- Security features

## 🚀 Deployment

### Using Docker
```bash
docker build -t social-media-app .
docker run -p 3000:3000 social-media-app
```

### Manual Deployment
1. Set `NODE_ENV=production`
2. Configure production database
3. Set up SSL certificates
4. Use PM2 for process management
5. Configure reverse proxy (Nginx)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built during internship program
- Inspired by modern social media platforms
- Focus on privacy and security best practices

## 📞 Support

For support, email your-email@example.com or create an issue on GitHub.

---

**Made with ❤️ for privacy-conscious social networking**