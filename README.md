# React Native To-Do App with Authentication (TypeScript)

This project is a simple **To-Do list app** built with **React Native CLI + TypeScript**.

Features:

- User registration and login (email + password) using AsyncStorage (basic demo auth).
- Per-user tasks stored in AsyncStorage.
- Add task with:
  - title
  - description (optional)
  - deadline (date-time as string)
  - priority (low / medium / high)
- Mark tasks as completed / pending.
- Delete tasks.
- Task list with **smart sorting algorithm** that mixes:
  - completion status
  - deadline
  - priority
  - creation time
- Filter tasks by **All / Pending / Completed**.
- Simple but modern dark UI.

> ⚠️ This auth implementation is for assignment/demo only and must **not** be used as-is in production apps.

## How to run

1. Make sure you have the React Native CLI environment ready.

2. Create a new bare React Native project (TypeScript template):

```bash
npx react-native init RnTodoAuthApp --template react-native-template-typescript
```

3. Replace the generated project files with the ones from this folder:

- Copy the `src` folder, `App.tsx`, `tsconfig.json`, `babel.config.js`, `package.json` etc.
- Run:

```bash
npm install
# or
yarn
```

4. Run the project:

```bash
npx react-native start
npx react-native run-android
# or
npx react-native run-ios
```

You can now register a new user and start adding tasks 🚀
