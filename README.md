# ChatGPT Clone - Full Stack Application

A responsive, feature-rich ChatGPT-style application built with React, Tailwind CSS, Node.js, and Express. The application features session-based conversations, structured data responses, and dark/light theme switching.

## 🚀 Features

### Frontend Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between light and dark modes with persistent settings
- **Session Management**: Each conversation has a unique URL and is saved in session history
- **Collapsible Sidebar**: Clean sidebar with session history and user info
- **Structured Data Display**: Beautiful table responses with interactive elements
- **Real-time Feedback**: Like/dislike functionality for assistant responses
- **Auto-scroll**: Automatic scrolling to latest messages
- **Typing Indicators**: Visual feedback during message processing

### Backend Features
- **RESTful API**: Clean API endpoints for all chat operations
- **Mock Data**: Rich mock data simulating real ChatGPT responses
- **Session Management**: Create, retrieve, and manage conversation sessions
- **Structured Responses**: API returns both text and tabular data
- **Feedback System**: Track likes and dislikes for responses
- **Error Handling**: Comprehensive error handling and validation

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with functional components and hooks
- **React Router DOM** - Client-side routing with session-based URLs
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **JavaScript (ES6+)** - Modern JavaScript features

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Fast, minimalist web framework
- **CORS** - Cross-Origin Resource Sharing middleware
- **Mock JSON Data** - No database required, all data served from memory

## 📁 Project Structure

```
chat-app-project/
│
├── backend/
│   ├── node_modules/
│   ├── server.js           # Express server and API routes
│   ├── mockData.js         # Mock conversation data and responses
│   ├── package.json        # Backend dependencies
│   └── package-lock.json
│
├── frontend/
│   ├── node_modules/
│   ├── public/
│   │   └── index.html      # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.js        # Session history sidebar
│   │   │   ├── ChatWindow.js     # Main chat interface
│   │   │   ├── ChatInput.js      # Message input component
│   │   │   ├── TableResponse.js  # Structured data tables
│   │   │   ├── AnswerFeedback.js # Like/dislike functionality
│   │   │   ├── ThemeToggle.js    # Dark/light mode toggle
│   │   │   └── LandingPage.js    # Welcome/new chat page
│   │   ├── App.js               # Main React component
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Tailwind CSS imports
│   ├── tailwind.config.js       # Tailwind configuration
│   ├── postcss.config.js        # PostCSS configuration
│   ├── package.json             # Frontend dependencies
│   └── package-lock.json
│
├── .gitignore                   # Git ignore rules
└── README.md                   # Project documentation
```

## 🚦 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/sessions` | Get all chat sessions |
| GET | `/api/new-chat` | Create a new chat session |
| GET | `/api/session/:id` | Get conversation history for a session |
| POST | `/api/chat/:id` | Send message and receive response |
| PUT | `/api/feedback/:messageId` | Update message feedback (like/dislike) |
| GET | `/api/health` | Health check endpoint |

## 🏃‍♂️ Getting Started

### Prerequisites
- **Node.js** (LTS version 16+ recommended)
- **npm** or **yarn** package manager
- **Git** (for cloning the repository)

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chat-app-project
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   npm start
   ```
   
   Backend will start on: http://localhost:5000
   
   API Health Check: http://localhost:5000/api/health

3. **Setup Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm start
   ```
   
   Frontend will start on: http://localhost:3000

### Development URLs

- **Frontend Application**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **API Health Check**: http://localhost:5000/api/health

## 🎯 Usage Guide

### Starting a New Chat
1. Visit the landing page at http://localhost:3000
2. Click "Start New Conversation" or use the "New Chat" button in the sidebar
3. You'll be redirected to a new session with a unique URL like `/chat/session_123456`

### Sending Messages
1. Type your message in the input field at the bottom
2. Press Enter or click the send button
3. The assistant will respond with structured data and tables when relevant

### Session Management
- All conversations are automatically saved
- Access previous conversations from the sidebar
- Each session has a unique URL for easy sharing and bookmarking

### Theme Switching
- Click the moon/sun icon in the top-right corner to toggle themes
- Theme preference is automatically saved to localStorage

### Providing Feedback
- Use the thumbs up/down buttons below assistant messages
- Feedback is tracked and can influence future responses

## 🎨 Design Features

### Responsive Design
- **Mobile**: Collapsible sidebar with overlay
- **Tablet**: Adaptive layout with optimized spacing  
- **Desktop**: Full sidebar with optimal content width

### Dark Mode Support
- Complete dark theme implementation
- Automatic system theme detection
- Smooth transitions between themes
- Persistent theme settings

### Interactive Elements
- Hover effects on all interactive components
- Loading states and animations
- Smooth scrolling and transitions
- Visual feedback for all user actions

## 🔧 Configuration

### Backend Configuration
```javascript
// server.js - Key configurations
const PORT = process.env.PORT || 5000;
```

### Frontend Configuration
```javascript
// API endpoint configuration
const API_URL = 'http://localhost:5000/api';
```

### Tailwind Configuration
```javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  // ... theme configurations
}
```

## 🚀 Deployment

### Local Production Build

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm install -g serve
serve -s build -p 3000
```

### Environment Variables
Create a `.env` file in the backend directory:
```
PORT=5000
NODE_ENV=production
```

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Backend: Change port in `server.js` or stop other processes on port 5000
   - Frontend: Change port with `PORT=3001 npm start`

2. **CORS Issues**
   - Ensure backend is running on port 5000
   - Check API_URL in frontend components

3. **Theme Not Persisting**
   - Check localStorage permissions in browser
   - Clear browser cache and localStorage

4. **Build Errors**
   - Delete `node_modules` and run `npm install` again
   - Ensure all dependencies are properly installed

### Development Tips

- Use browser dev tools to inspect API calls
- Check console for any error messages
- Verify both servers are running simultaneously
- Test responsive design using browser dev tools

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the troubleshooting section above
- Review the API documentation

---

**Built with ❤️ using React, Tailwind CSS, Node.js, and Express**