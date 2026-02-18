// Example: Simple Counter Component
// This shows how to use React state and event handlers

import { useState } from 'react';

function Counter() {
  // useState is a React Hook for managing state
  // count is the current value, setCount is a function to update it
  const [count, setCount] = useState(0);

  // Event handler functions
  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Counter Example</h2>
      
      {/* Display the current count */}
      <div className="text-4xl font-bold text-center my-6 text-blue-600">
        {count}
      </div>

      {/* Buttons with Tailwind styling */}
      <div className="flex gap-2">
        <button 
          onClick={decrement}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded transition-colors"
        >
          -
        </button>
        
        <button 
          onClick={reset}
          className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded transition-colors"
        >
          Reset
        </button>
        
        <button 
          onClick={increment}
          className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded transition-colors"
        >
          +
        </button>
      </div>
    </div>
  );
}

export default Counter;
