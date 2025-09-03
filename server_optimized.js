require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const flash = require('connect-flash');
const pool = require('./db');
const http = require('http');
const { Server } = require('socket.io');
const compression = require('compression');
const helmet = require('helmet');

// Create Express app
const app = express();
const server = http.createServer(app);

// Optimized Socket.IO configuration
const io = new Server(server, {
  cors: {
    origin: process.env.NODE_ENV === 'production' ? process.env.FRONTEND_URL : "*",
    methods: ["GET", "POST"],
    credentials: true
  },
  pingTimeout: 30000,
  pingInterval: 10000,
  transports: ['websocket', 'polling'],
  allowEIO3: true
});

// Security middleware
app.use(helmet({
  contentSecurityPolicy: false // Disable for development
}));

// Compression middleware
app.use(compression());

// Make io available in controllers
app.set('io', io);

// Optimized middleware
app.use(express.json({ limit: '5mb' })); // Reduced from 10mb
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// Static files with caching
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: process.env.NODE_ENV === 'production' ? '1d' : 0,
  etag: true
}));

// Optimized session configuration
const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: process.env.NODE_ENV === 'production',
    maxAge: 12 * 60 * 60 * 1000, // Reduced to 12 hours
    httpOnly: true,
    sameSite: 'strict'
  },
  name: 'sessionId' // Custom session name
});

app.use(sessionMiddleware);
app.use(flash());

// Remove debug middleware in production
if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Optimized routes
app.use('/', require('./routes/authRoutes'));
app.use('/', require('./routes/userRoutes'));
app.use('/', require('./routes/settingsRoutes'));
app.use('/api', require('./routes/apiRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));
app.use('/api/comments', require('./routes/commentRoutes'));
app.use('/api/chat', require('./routes/chatRoutes'));
app.use('/api/follow', require('./routes/followRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));

// Optimized route handlers
const authCheck = (req, res, next) => {
  if (!req.session?.user) {
    return res.redirect('/login');
  }
  next();
};

app.get('/posts', authCheck, (req, res) => {
  res.render('posts', { user: req.session.user });
});

app.get('/notifications', authCheck, (req, res) => {
  res.render('notifications', { user: req.session.user });
});

app.get('/requests', authCheck, (req, res) => {
  res.render('requests', { user: req.session.user });
});

// Root route
app.get('/', (req, res) => {
  if (req.session?.user) {
    return res.redirect('/dashboard');
  }
  res.redirect('/login');
});

// Optimized Socket.IO setup
const connectedUsers = new Map();

io.use((socket, next) => {
  sessionMiddleware(socket.request, {}, next);
});

io.on('connection', (socket) => {
  const userId = socket.request.session?.user?.id;
  
  if (userId) {
    connectedUsers.set(userId, socket.id);
    socket.join(`user_${userId}`);
    socket.userId = userId;
    
    // Notify user is online (throttled)
    socket.broadcast.emit('user_status', { userId, status: 'online' });
  }
  
  socket.on('disconnect', () => {
    if (socket.userId) {
      connectedUsers.delete(socket.userId);
      socket.broadcast.emit('user_status', { userId: socket.userId, status: 'offline' });
    }
  });
  
  // Optimized message handling
  socket.on('privateMessage', (data, callback) => {
    try {
      const recipientSocketId = connectedUsers.get(data.recipient_id);
      
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('newMessage', data.message);
      }
      
      socket.emit('messageSent', { 
        messageId: data.message.id || Date.now(),
        recipientId: data.recipient_id,
        status: 'sent'
      });
      
      callback?.({ success: true });
    } catch (err) {
      console.error('Message error:', err);
      callback?.({ success: false });
    }
  });
  
  // Throttled typing indicators
  let typingTimeout;
  socket.on('typing', (data) => {
    clearTimeout(typingTimeout);
    io.to(`user_${data.recipient_id}`).emit('userTyping', {
      userId: data.sender_id,
      isTyping: data.isTyping
    });
    
    if (data.isTyping) {
      typingTimeout = setTimeout(() => {
        io.to(`user_${data.recipient_id}`).emit('userTyping', {
          userId: data.sender_id,
          isTyping: false
        });
      }, 3000);
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: 'Server Error',
    details: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('error', { message: 'Page not found' });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Optimized server running on http://localhost:${PORT}`);
});

module.exports = { app, server, io };