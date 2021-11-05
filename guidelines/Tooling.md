## Tooling

- **In-app Developer Menu**: You can access the developer menu by shaking your device.

  - **Show Perf Monitor** is one of the options, which will show you FPS count on JS and UI thread for your info. This will help you with performance lag debugging.

  - **Show Inspector** will open up the layout inspector tools, which will help you debug the element styles.

- **Debugging**: [Flipper](https://fbflipper.com/) is a platform for debugging iOS, Android and React Native apps. React Native apps support Flipper by default, Expo apps need to be additionally configured. Some useful plugins include: Network (analyze network request), Databases (explore async storage), Logs and Crash Reporter and more. You can also create screenshots and capture screencasts from device directly.

- **Updating React Native version** [React Native Upgrade Helper](https://react-native-community.github.io/upgrade-helper/) is a tool that guides you through the React Native version upgrades. It will show you the diff between your and the target React Native version.

- **Redux Dev Tools**: If you are using Redux for the state management, you can use React Native Debugger with the Redux plugin to [debug](https://dev.to/dev_astador/how-to-debug-redux-in-a-react-native-app-4b19)
