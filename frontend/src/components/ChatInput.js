import React, { useState, useRef, useEffect } from 'react';

const ChatInput = ({ onSendMessage, loading = false, placeholder = "Type your message..." }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [message]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !loading) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="flex items-end space-x-3 p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            rows={1}
            disabled={loading}
            className="
              w-full px-4 py-3 pr-12 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 
              rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent 
              disabled:opacity-50 disabled:cursor-not-allowed max-h-30 text-gray-900 dark:text-white
              placeholder-gray-500 dark:placeholder-gray-400
            "
          />
          
          {/* Send Button Inside Input */}
          <button
            type="submit"
            disabled={!message.trim() || loading}
            className="
              absolute right-2 bottom-2 p-2 rounded-lg bg-primary-600 text-white 
              disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed 
              hover:bg-primary-700 disabled:hover:bg-gray-300 dark:disabled:hover:bg-gray-600
              transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500
            "
          >
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            )}
          </button>
        </div>
      </div>
      
      {/* Quick Actions/Suggestions */}
      {message.length === 0 && (
        <div className="px-4 pb-2">
          <div className="flex items-center space-x-2 overflow-x-auto">
            <QuickAction 
              text="Analyze data" 
              icon="📊" 
              onClick={() => setMessage('Help me analyze my data with charts and insights')}
            />
            <QuickAction 
              text="Explain concept" 
              icon="💡" 
              onClick={() => setMessage('Can you explain this concept to me?')}
            />
            <QuickAction 
              text="Code review" 
              icon="🔍" 
              onClick={() => setMessage('Please review my code and suggest improvements')}
            />
            <QuickAction 
              text="Compare options" 
              icon="⚖️" 
              onClick={() => setMessage('Help me compare these options')}
            />
          </div>
        </div>
      )}
    </form>
  );
};

const QuickAction = ({ text, icon, onClick }) => (
  <button
    onClick={onClick}
    className="
      flex items-center space-x-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 
      hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full text-sm 
      text-gray-700 dark:text-gray-300 transition-colors duration-200 
      whitespace-nowrap flex-shrink-0
    "
  >
    <span>{icon}</span>
    <span>{text}</span>
  </button>
);

export default ChatInput;