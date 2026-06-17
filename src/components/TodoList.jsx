import React, { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';
import TodoItem from './TodoItem';

const TodoList = () => {
  const { todos } = useContext(TodoContext);

  if (todos.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        <i className="fa-regular fa-clipboard text-4xl mb-3"></i>
        <p>No tasks yet! Add one above.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
      
      <div className="mt-4 text-sm text-gray-500 text-right">
        {todos.filter(t => t.completed).length} of {todos.length} tasks completed
      </div>
    </div>
  );
};

export default TodoList;
