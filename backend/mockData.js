// Mock data for ChatGPT-style application
const { v4: uuidv4 } = require('crypto');

// Generate unique session ID
const generateSessionId = () => {
  return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
};

// Mock sessions data
let sessions = [
  {
    id: 'session_1699934123456_abc123',
    title: 'Python Data Analysis',
    createdAt: '2024-11-14T10:30:00Z',
    lastActivity: '2024-11-14T11:45:00Z'
  },
  {
    id: 'session_1699934987654_def456',
    title: 'React Best Practices',
    createdAt: '2024-11-14T09:15:00Z',
    lastActivity: '2024-11-14T10:20:00Z'
  },
  {
    id: 'session_1699935567890_ghi789',
    title: 'Database Design Tips',
    createdAt: '2024-11-13T16:45:00Z',
    lastActivity: '2024-11-13T17:30:00Z'
  }
];

// Mock conversations data
let conversations = {
  'session_1699934123456_abc123': [
    {
      id: 'msg_1',
      type: 'user',
      content: 'Can you help me analyze sales data?',
      timestamp: '2024-11-14T10:30:00Z'
    },
    {
      id: 'msg_2',
      type: 'assistant',
      content: 'I\'d be happy to help you analyze sales data! Here\'s a comprehensive breakdown of key metrics you should track:',
      tableData: {
        title: 'Sales Performance Metrics',
        headers: ['Metric', 'Q1 2024', 'Q2 2024', 'Q3 2024', 'Change %'],
        rows: [
          ['Total Revenue', '$125,000', '$142,000', '$158,000', '+11.3%'],
          ['Units Sold', '2,450', '2,780', '3,120', '+12.2%'],
          ['Average Order Value', '$51.02', '$51.08', '$50.64', '-0.9%'],
          ['Customer Acquisition', '345', '412', '498', '+20.9%'],
          ['Return Rate', '3.2%', '2.8%', '2.1%', '-25.0%']
        ]
      },
      timestamp: '2024-11-14T10:31:00Z',
      likes: 5,
      dislikes: 0
    }
  ],
  'session_1699934987654_def456': [
    {
      id: 'msg_3',
      type: 'user',
      content: 'What are the best practices for React development?',
      timestamp: '2024-11-14T09:15:00Z'
    },
    {
      id: 'msg_4',
      type: 'assistant',
      content: 'Here are the essential React best practices that will help you write cleaner, more maintainable code:',
      tableData: {
        title: 'React Development Best Practices',
        headers: ['Practice', 'Importance', 'Benefit', 'Example'],
        rows: [
          ['Use Functional Components', 'High', 'Simpler syntax, hooks support', 'const MyComponent = () => {}'],
          ['Implement PropTypes', 'Medium', 'Type checking, debugging', 'MyComponent.propTypes = {}'],
          ['Keep Components Small', 'High', 'Reusability, maintainability', '< 100 lines per component'],
          ['Use Custom Hooks', 'Medium', 'Logic reusability', 'useCustomHook()'],
          ['Optimize Re-renders', 'High', 'Performance improvement', 'React.memo, useMemo']
        ]
      },
      timestamp: '2024-11-14T09:16:00Z',
      likes: 8,
      dislikes: 1
    }
  ],
  'session_1699935567890_ghi789': [
    {
      id: 'msg_5',
      type: 'user',
      content: 'How should I design a database schema?',
      timestamp: '2024-11-13T16:45:00Z'
    },
    {
      id: 'msg_6',
      type: 'assistant',
      content: 'Database schema design is crucial for application performance. Here\'s a structured approach with key principles:',
      tableData: {
        title: 'Database Design Principles',
        headers: ['Principle', 'Description', 'Impact', 'Example'],
        rows: [
          ['Normalization', 'Eliminate data redundancy', 'Data integrity', '3NF compliance'],
          ['Proper Indexing', 'Speed up query performance', 'Query optimization', 'Index on foreign keys'],
          ['Meaningful Names', 'Clear table/column names', 'Maintainability', 'user_profiles vs up'],
          ['Data Types', 'Choose appropriate types', 'Storage efficiency', 'INT vs VARCHAR'],
          ['Relationships', 'Define clear associations', 'Data consistency', 'Foreign key constraints']
        ]
      },
      timestamp: '2024-11-13T16:46:00Z',
      likes: 12,
      dislikes: 0
    }
  ]
};

// Sample responses for new questions
const mockResponses = [
  {
    content: 'Based on current industry trends, here\'s a comprehensive analysis of the topic:',
    tableData: {
      title: 'Industry Analysis Overview',
      headers: ['Category', 'Current Trend', 'Growth Rate', 'Forecast'],
      rows: [
        ['Technology', 'AI Integration', '+45%', 'Exponential'],
        ['Healthcare', 'Digital Health', '+32%', 'Strong Growth'],
        ['Finance', 'Fintech Innovation', '+28%', 'Steady Growth'],
        ['Education', 'Online Learning', '+56%', 'Rapid Expansion'],
        ['Retail', 'E-commerce', '+23%', 'Moderate Growth']
      ]
    }
  },
  {
    content: 'Here\'s a detailed comparison to help you make an informed decision:',
    tableData: {
      title: 'Comparative Analysis',
      headers: ['Feature', 'Option A', 'Option B', 'Option C', 'Recommendation'],
      rows: [
        ['Performance', 'High', 'Medium', 'Very High', 'Option C'],
        ['Cost', '$100', '$75', '$150', 'Option B'],
        ['Ease of Use', 'Complex', 'Simple', 'Moderate', 'Option B'],
        ['Scalability', 'Good', 'Limited', 'Excellent', 'Option C'],
        ['Support', 'Basic', 'Premium', 'Enterprise', 'Option C']
      ]
    }
  },
  {
    content: 'I\'ve compiled the key metrics and data points for your reference:',
    tableData: {
      title: 'Key Performance Indicators',
      headers: ['Metric', 'Current Value', 'Target', 'Status', 'Action Required'],
      rows: [
        ['Conversion Rate', '3.2%', '5.0%', 'Below Target', 'Optimize funnel'],
        ['Customer Satisfaction', '4.2/5', '4.5/5', 'Good', 'Minor improvements'],
        ['Response Time', '1.2s', '1.0s', 'Above Target', 'Performance tuning'],
        ['User Retention', '78%', '80%', 'Close', 'Engagement campaigns'],
        ['Revenue Growth', '15%', '20%', 'Below Target', 'Strategy review']
      ]
    }
  }
];

module.exports = {
  sessions,
  conversations,
  mockResponses,
  generateSessionId
};
