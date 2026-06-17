# Exploring React.js Fundamentals

## What is React?
React is a declarative, efficient, and flexible JavaScript library for building user interfaces. Developed by Facebook (Meta), it allows developers to build complex UIs from small, isolated pieces of code called "components."

## Why Use React?
1. **Component-Based Architecture:** React is heavily reliant on components. A component is essentially a custom, reusable HTML tag. This makes code easier to read, maintain, and test.
2. **Virtual DOM:** Manipulating the real Document Object Model (DOM) is slow. React creates an in-memory data structure cache (the Virtual DOM), computes the resulting differences, and then updates the browser's displayed DOM efficiently.
3. **Unidirectional Data Flow:** Data in React always flows down (from parent to child). This makes debugging easier because you always know exactly where data is coming from.
4. **Massive Ecosystem:** React has the largest community and ecosystem of any frontend framework, meaning there is a package or solution for almost any problem.

## Component Design Process
When building an application, you should break the UI down into a component hierarchy.
1. **Break the UI into a hierarchy:** Draw boxes around every component in your mockup.
2. **Build a static version in React:** Build components that reuse other components and pass data using `props`.
3. **Identify the minimal representation of UI state:** Figure out the absolute minimum state your application needs to function.
4. **Identify where state should live:** Determine which component mutates or owns the state.
5. **Add Inverse Data Flow:** Pass callbacks down to child components so they can update the parent's state.

## Hooks Use Cases
Hooks were introduced in React 16.8. They allow you to use state and other React features without writing a class.
- `useState`: Used to declare a state variable that can be updated over time (e.g., tracking form input, toggling a modal).
- `useEffect`: Used to perform side effects in functional components (e.g., data fetching, setting up a subscription, manually changing the DOM).
- `useContext`: Used to subscribe to React context without introducing nesting.

## Using Context API
Prop-drilling (passing props down through multiple layers of components) can become tedious. The Context API provides a way to share values like these between components without having to explicitly pass a prop through every level of the tree. It is ideal for global state like themes, user authentication status, or, in this project's case, the global list of Todos.

---

## Practical Application: Context API Todo App
This repository contains a working Todo Application built entirely with React Functional Components, Hooks (`useState`, `useContext`), and the Context API for state management. 

It demonstrates:
- **Component Rendering:** Breaking the UI into `TodoList`, `TodoItem`, and `AddTodo`.
- **State Management:** Using a centralized `TodoContext` to hold the list of tasks.
- **Interactivity:** Adding, toggling, and deleting tasks.
