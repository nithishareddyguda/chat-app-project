import React from 'react';

const TableResponse = ({ tableData }) => {
  if (!tableData || !tableData.headers || !tableData.rows) {
    return null;
  }

  const { title, headers, rows } = tableData;

  return (
    <div className="mt-4">
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
          {title}
        </h3>
      )}
      
      <div className="table-container">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              {headers.map((header, index) => (
                <th
                  key={index}
                  className="table-header"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-600">
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={rowIndex % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-700'}
              >
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="table-cell">
                    <div className={getCellStyle(cell)}>
                      {formatCellContent(cell)}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Helper function to determine cell styling based on content
const getCellStyle = (content) => {
  const str = String(content);
  
  // Check if it's a percentage
  if (str.includes('%')) {
    const value = parseFloat(str.replace('%', ''));
    if (value > 0) {
      return 'text-green-600 dark:text-green-400 font-medium';
    } else if (value < 0) {
      return 'text-red-600 dark:text-red-400 font-medium';
    }
  }
  
  // Check if it's a currency
  if (str.includes('$')) {
    return 'font-medium text-gray-900 dark:text-gray-100';
  }
  
  // Check for status indicators
  if (['High', 'Good', 'Excellent', 'Strong Growth', 'Exponential'].includes(str)) {
    return 'text-green-600 dark:text-green-400 font-medium';
  }
  
  if (['Low', 'Poor', 'Below Target'].includes(str)) {
    return 'text-red-600 dark:text-red-400 font-medium';
  }
  
  if (['Medium', 'Moderate', 'Close'].includes(str)) {
    return 'text-yellow-600 dark:text-yellow-400 font-medium';
  }
  
  // Default styling
  return 'text-gray-900 dark:text-gray-100';
};

// Helper function to format cell content
const formatCellContent = (content) => {
  const str = String(content);
  
  // Add icons for certain types of content
  if (str.includes('+') && str.includes('%')) {
    return (
      <span className="flex items-center space-x-1">
        <span>📈</span>
        <span>{str}</span>
      </span>
    );
  }
  
  if (str.includes('-') && str.includes('%')) {
    return (
      <span className="flex items-center space-x-1">
        <span>📉</span>
        <span>{str}</span>
      </span>
    );
  }
  
  if (str.includes('$')) {
    return (
      <span className="flex items-center space-x-1">
        <span>💰</span>
        <span>{str}</span>
      </span>
    );
  }
  
  return content;
};

export default TableResponse;