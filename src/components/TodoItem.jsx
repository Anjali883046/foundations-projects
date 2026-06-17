import React, { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

const TodoItem = ({ todo }) => {
  const { toggleTodo, deleteTodo } = useContext(TodoContext);

  return (
    <div className={`flex items-center justify-between p-4 mb-2 rounded-lg border ${todo.completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-300 shadow-sm'}`}>
      <div className="flex items-center gap-3">
        <button 
          onClick={() => toggleTodo(todo.id)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${todo.completed ? 'bg-green-500 border-green-500' : 'border-gray-400 hover:border-green-500'}`}
        >
          {todo.completed && <i className="fa-solid fa-check text-white text-xs"></i>}
        </button>
        <span className={`text-lg ${todo.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
          {todo.text}
        </span>
      </div>
      <button 
        onClick={() => deleteTodo(todo.id)}
        className="text-red-400 hover:text-red-600 transition"
      >
        <i className="fa-solid fa-trash"></i>
      </button>
    </div>
  );
};

export default TodoItem;
