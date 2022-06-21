## Tooling

- **In-app Developer Menu**: You can access the developer menu by shaking your device.

  - **Show Perf Monitor** is one of the options, which will show you FPS count on JS and UI thread for your info. This will help you with performance lag debugging.

  - **Show Inspector** will open up the layout inspector tools, which will help you debug the element styles.

- **Debugging**: [Flipper](https://fbflipper.com/) is a platform for debugging iOS, Android and React Native apps. React Native apps support Flipper by default, Expo with expo-dev-client also work. Some useful plugins include: Network (analyze network request), Databases (explore async storage), Logs and Crash Reporter and more. You can also create screenshots and capture screencasts from device directly.

- **Redux Dev Tools**: If you are using Redux for the state management, you can use React Native Debugger with the Redux plugin to [debug](https://dev.to/dev_astador/how-to-debug-redux-in-a-react-native-app-4b19)

- **Updating React Native version** Frequent updates are the best way to keep the scope of updates small, managable and secure. Update each package, for the Expo part, you can get help [here](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/).
