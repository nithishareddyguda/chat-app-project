const express = require('express');
const cors = require('cors');
const { sessions, conversations, mockResponses, generateSessionId } = require('./mockData');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Utility function to generate session titles from first message
const generateSessionTitle = (firstMessage) => {
  if (!firstMessage || firstMessage.length < 10) {
    return 'New Conversation';
  }
  return firstMessage.length > 30 ? firstMessage.substring(0, 30) + '...' : firstMessage;
};

// API Routes

// GET /api/sessions - Get all sessions
app.get('/api/sessions', (req, res) => {
  try {
    // Sort sessions by last activity (most recent first)
    const sortedSessions = sessions.sort((a, b) => 
      new Date(b.lastActivity) - new Date(a.lastActivity)
    );
    
    res.json({
      success: true,
      sessions: sortedSessions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch sessions',
      error: error.message
    });
  }
});

// GET /api/new-chat - Create new session
app.get('/api/new-chat', (req, res) => {
  try {
    const newSessionId = generateSessionId();
    const newSession = {
      id: newSessionId,
      title: 'New Chat',
      createdAt: new Date().toISOString(),
      lastActivity: new Date().toISOString()
    };
    
    // Add to sessions array
    sessions.unshift(newSession);
    
    // Initialize empty conversation
    conversations[newSessionId] = [];
    
    res.json({
      success: true,
      sessionId: newSessionId,
      session: newSession
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create new session',
      error: error.message
    });
  }
});

// GET /api/session/:id - Get conversation history for a session
app.get('/api/session/:id', (req, res) => {
  try {
    const sessionId = req.params.id;
    
    // Check if session exists
    const session = sessions.find(s => s.id === sessionId);
    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }
    
    // Get conversation history
    const conversation = conversations[sessionId] || [];
    
    res.json({
      success: true,
      session: session,
      conversation: conversation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch session history',
      error: error.message
    });
  }
});

// POST /api/chat/:id - Send message and get response
app.post('/api/chat/:id', (req, res) => {
  try {
    const sessionId = req.params.id;
    const { message } = req.body;
    
    if (!message || message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Message cannot be empty'
      });
    }
    
    // Check if session exists
    let session = sessions.find(s => s.id === sessionId);
    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }
    
    // Initialize conversation if it doesn't exist
    if (!conversations[sessionId]) {
      conversations[sessionId] = [];
    }
    
    // Create user message
    const userMessage = {
      id: `msg_${Date.now()}_user`,
      type: 'user',
      content: message.trim(),
      timestamp: new Date().toISOString()
    };
    
    // Add user message to conversation
    conversations[sessionId].push(userMessage);
    
    // Generate assistant response
    const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
    const assistantMessage = {
      id: `msg_${Date.now()}_assistant`,
      type: 'assistant',
      content: randomResponse.content,
      tableData: randomResponse.tableData,
      timestamp: new Date().toISOString(),
      likes: 0,
      dislikes: 0
    };
    
    // Add assistant response to conversation
    conversations[sessionId].push(assistantMessage);
    
    // Update session title if this is the first message
    if (conversations[sessionId].filter(msg => msg.type === 'user').length === 1) {
      session.title = generateSessionTitle(message);
    }
    
    // Update last activity
    session.lastActivity = new Date().toISOString();
    
    res.json({
      success: true,
      userMessage: userMessage,
      assistantMessage: assistantMessage,
      session: session
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to process message',
      error: error.message
    });
  }
});

// PUT /api/feedback/:messageId - Update message feedback (likes/dislikes)
app.put('/api/feedback/:messageId', (req, res) => {
  try {
    const messageId = req.params.messageId;
    const { type } = req.body; // 'like' or 'dislike'
    
    if (!['like', 'dislike'].includes(type)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid feedback type. Use "like" or "dislike"'
      });
    }
    
    // Find the message across all conversations
    let messageFound = false;
    for (const sessionId in conversations) {
      const conversation = conversations[sessionId];
      const message = conversation.find(msg => msg.id === messageId);
      
      if (message && message.type === 'assistant') {
        if (type === 'like') {
          message.likes = (message.likes || 0) + 1;
        } else {
          message.dislikes = (message.dislikes || 0) + 1;
        }
        messageFound = true;
        
        return res.json({
          success: true,
          message: 'Feedback recorded',
          likes: message.likes,
          dislikes: message.dislikes
        });
      }
    }
    
    if (!messageFound) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to record feedback',
      error: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'ChatGPT Clone API is running',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
  console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;
