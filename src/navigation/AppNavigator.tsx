import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '@screens/LoginScreen';
import RegisterScreen from '@screens/RegisterScreen';
import TaskListScreen from '@screens/TaskListScreen';
import { useAuth } from '@context/AuthContext';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Tasks: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * AppNavigator decides which screen stack to render
 * based on whether the user is logged in.
 */
const AppNavigator: React.FC = () => {
  const { user } = useAuth();

  return (
    <Stack.Navigator>
      {user ? (
        <Stack.Screen
          name="Tasks"
          component={TaskListScreen}
          options={{
            title: 'My Tasks',
          }}
        />
      ) : (
        <>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{
              title: 'Login',
            }}
          />
          <Stack.Screen
            name="Register"
            component={RegisterScreen}
            options={{
              title: 'Register',
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;
