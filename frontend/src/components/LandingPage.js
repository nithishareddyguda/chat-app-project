import React from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleNewChat = async () => {
    try {
      const response = await fetch(`${API_URL}/new-chat`);
      const data = await response.json();
      if (data.success) {
        navigate(`/chat/${data.sessionId}`);
      }
    } catch (error) {
      console.error('Error creating new chat:', error);
    }
  };

  const suggestions = [
    {
      title: "Analyze Data",
      description: "Help me analyze sales data with charts and insights",
      icon: "📊"
    },
    {
      title: "Learn React",
      description: "Explain React best practices and modern patterns",
      icon: "⚛️"
    },
    {
      title: "Code Review",
      description: "Review my code and suggest improvements",
      icon: "🔍"
    },
    {
      title: "Database Design",
      description: "Help me design an efficient database schema",
      icon: "🗄️"
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full px-4">
      <div className="max-w-4xl w-full text-center">
        {/* Hero Section */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Chat<span className="text-primary-600">GPT</span> Clone
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Ask me anything and get detailed responses with structured data
          </p>
          
          <button
            onClick={handleNewChat}
            className="btn-primary text-lg px-8 py-3 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200"
          >
            Start New Conversation
          </button>
        </div>

        {/* Example Prompts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={handleNewChat}
              className="group p-6 text-left rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-md transition-all duration-200 bg-white dark:bg-gray-800"
            >
              <div className="flex items-start space-x-4">
                <span className="text-2xl">{suggestion.icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400">
                    {suggestion.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    {suggestion.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-4">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Structured Data</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              Get responses with organized tables and charts
            </p>
          </div>
          
          <div className="p-4">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Session History</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              All conversations are saved and easily accessible
            </p>
          </div>
          
          <div className="p-4">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Dark Mode</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              Switch between light and dark themes seamlessly
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;