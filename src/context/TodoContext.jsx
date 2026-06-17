import React, { createContext, useState } from 'react';

// 1. Create the Context
export const TodoContext = createContext();

// 2. Create the Provider Component
export const TodoProvider = ({ children }) => {
  // Using the useState hook for state management
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React Fundamentals', completed: true },
    { id: 2, text: 'Understand Context API', completed: false },
    { id: 3, text: 'Build a Todo App', completed: false }
  ]);

  // Function to add a new task
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  // Function to toggle task completion
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Function to delete a task
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // 3. Provide the state and functions to children
  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, deleteTodo }}>
      {children}
    </TodoContext.Provider>
  );
};
