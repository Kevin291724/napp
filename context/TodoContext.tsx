import React, { createContext, useState, ReactNode } from 'react';
import { Todo, TodoContextType } from '../types';

export const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', title: 'Ejemplo', description: 'Descripción de ejemplo' }
  ]);

  const addTodo = ({ title, description }: Omit<Todo, 'id'>) => {
    setTodos([...todos, {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description
    }]);
  };

  const getTodoById = (id: string) => todos.find(todo => todo.id === id);

  return (
    <TodoContext.Provider value={{ todos, addTodo, getTodoById }}>
      {children}
    </TodoContext.Provider>
  );
};