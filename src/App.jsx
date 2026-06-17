import React from 'react';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';

function App() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">React Fundamentals</h1>
          <p className="text-lg text-gray-600">Demonstrating Components, Hooks, and Context API</p>
        </div>

        {/* Main Application Box */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <i className="fa-solid fa-list-check text-blue-600"></i> My Tasks
          </h2>
          
          <AddTodo />
          <TodoList />
        </div>
        
        <p className="text-center text-sm text-gray-400 mt-8">
          Built for the edquest React.js Assignment
        </p>

      </div>
    </div>
  );
}

export default App;
