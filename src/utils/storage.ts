import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task, User } from '@types/index';

const USERS_KEY = 'APP_USERS';
const CURRENT_USER_KEY = 'APP_CURRENT_USER';

export const getUsers = async (): Promise<{ email: string; password: string }[]> => {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

export const saveUsers = async (users: { email: string; password: string }[]) => {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const saveCurrentUser = async (user: User | null) => {
  if (!user) {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
  } else {
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  }
};

export const getCurrentUser = async (): Promise<User | null> => {
  const raw = await AsyncStorage.getItem(CURRENT_USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const getTasksKeyForUser = (email: string) => `TASKS_${email}`;

export const getTasksForUser = async (user: User): Promise<Task[]> => {
  const key = getTasksKeyForUser(user.email);
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

export const saveTasksForUser = async (user: User, tasks: Task[]) => {
  const key = getTasksKeyForUser(user.email);
  await AsyncStorage.setItem(key, JSON.stringify(tasks));
};
