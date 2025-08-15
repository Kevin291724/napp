import React from 'react';
import { TodoProvider } from './context/TodoContext';
import { AppNavigator } from './navigation/AppNavigator';

export default function App() {
  return (
    <TodoProvider>
      <AppNavigator />
    </TodoProvider>
  );
}