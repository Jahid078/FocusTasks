import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/context/AuthContext';
import { TaskProvider } from './src/context/TaskContext';
import AppNavigator from './src/navigation/AppNavigator';

/**
 * Root component that wires up:
 * - AuthProvider: handles login / register / logout
 * - TaskProvider: handles task CRUD + sorting, scoped per user
 * - React Navigation: handles screen navigation
 */
const App = () => {
  return (
    <AuthProvider>
      <TaskProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </TaskProvider>
    </AuthProvider>
  );
};

export default App;
