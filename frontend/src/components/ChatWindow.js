import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ChatInput from './ChatInput';
import TableResponse from './TableResponse';
import AnswerFeedback from './AnswerFeedback';

const API_URL = 'http://localhost:5000/api';

const ChatWindow = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [conversation, setConversation] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sessionInfo, setSessionInfo] = useState(null);
  const messagesEndRef = useRef(null);

  // Scroll to bottom when new messages are added
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation]);

  // Fetch conversation history when component mounts or sessionId changes
  useEffect(() => {
    if (sessionId) {
      fetchConversationHistory();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  const fetchConversationHistory = async () => {
    try {
      const response = await fetch(`${API_URL}/session/${sessionId}`);
      const data = await response.json();
      
      if (data.success) {
        setConversation(data.conversation || []);
        setSessionInfo(data.session);
      } else {
        console.error('Session not found');
        navigate('/');
      }
    } catch (error) {
      console.error('Error fetching conversation:', error);
      navigate('/');
    }
  };

  const handleSendMessage = async (message) => {
    if (!message.trim()) return;

    setLoading(true);

    // Add user message immediately to the conversation
    const userMessage = {
      id: `temp_${Date.now()}`,
      type: 'user',
      content: message,
      timestamp: new Date().toISOString()
    };
    
    setConversation(prev => [...prev, userMessage]);

    try {
      const response = await fetch(`${API_URL}/chat/${sessionId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();
      
      if (data.success) {
        // Replace the temporary user message and add assistant response
        setConversation(prev => [
          ...prev.slice(0, -1), // Remove temporary message
          data.userMessage,
          data.assistantMessage
        ]);
        
        // Update session info if provided
        if (data.session) {
          setSessionInfo(data.session);
        }
      } else {
        console.error('Error sending message:', data.message);
        // Remove the temporary user message
        setConversation(prev => prev.slice(0, -1));
      }
    } catch (error) {
      console.error('Error sending message:', error);
      // Remove the temporary user message
      setConversation(prev => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!sessionId) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Invalid Session
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            This chat session does not exist.
          </p>
          <button 
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      {sessionInfo && (
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {sessionInfo.title}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Started {new Date(sessionInfo.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              Active
            </span>
          </div>
        </div>
      )}

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {conversation.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-md">
              <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Start the Conversation
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Ask me anything! I'll provide detailed answers with structured data and insights.
              </p>
            </div>
          </div>
        ) : (
          conversation.map((message) => (
            <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-4xl ${message.type === 'user' ? 'w-auto' : 'w-full'}`}>
                {/* Message Header */}
                <div className={`flex items-center mb-2 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className="flex items-center space-x-2">
                    {message.type === 'assistant' && (
                      <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                    )}
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {message.type === 'user' ? 'You' : 'Assistant'}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {formatTimestamp(message.timestamp)}
                    </span>
                  </div>
                </div>

                {/* Message Content */}
                <div className={message.type === 'user' ? 'message-user' : 'message-assistant'}>
                  <div className="whitespace-pre-wrap">{message.content}</div>
                  
                  {/* Table Data for Assistant Messages */}
                  {message.type === 'assistant' && message.tableData && (
                    <TableResponse tableData={message.tableData} />
                  )}
                  
                  {/* Feedback for Assistant Messages */}
                  {message.type === 'assistant' && (
                    <AnswerFeedback 
                      messageId={message.id}
                      initialLikes={message.likes}
                      initialDislikes={message.dislikes}
                    />
                  )}
                </div>
              </div>
            </div>
          ))
        )}

        {/* Loading indicator */}
        {loading && (
          <div className="flex justify-start">
            <div className="max-w-4xl">
              <div className="flex items-center mb-2">
                <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center mr-2">
                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">Assistant</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">thinking...</span>
              </div>
              <div className="message-assistant">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-gray-600 dark:text-gray-400">Generating response...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <ChatInput 
        onSendMessage={handleSendMessage} 
        loading={loading}
        placeholder="Ask me anything..."
      />
    </div>
  );
};

export default ChatWindow;