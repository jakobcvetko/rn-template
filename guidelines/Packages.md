## Packages

- **Navigation**: [React Navigation](https://reactnavigation.org/) is a good option.
- **Styling**: You can style your React Native components with the the included StyleSheet module. Inline styles can be used to change a certain property of the style and for the dynamic styles. For more advanced use cases you can also use additional packages like Styled Components.
- **Animations**: React Native ships with it's own Animated module for creating simple animations. For improved performance, use the "useNativeDriver" flag as much as possible. This will run the animations on the UI thread instead of the JS thread. For more advanced use cases there is a React Native Reanimated library, which offers better performance, but has a learning curve.
- **Type checking**: We suggest using TypeScript in the codebase, since it eliminates a lot of bugs and offers superior refactoring capabilities. Type checking and linting should be done on the CI as well.
- **Error reporting**: Sentry is a good tool for error report monitoring. Some of the native crashes can be observed on the App Store / Play Console as well.
- **Internationalization**:: [react-i18next](https://react.i18next.com/)

### Choosing 3rd party packages

- [React Native Directory](https://reactnative.directory/) is a good page to find suitable packages. Make sure to check the monthly downloads count and how often the package is updated.
- [Expo packages](https://docs.expo.dev/versions/latest/) are usually a good first choice, since they are updated regularly and proven to work with Expo projects. They usually require that you first install react-native-unimodules in order to use in your React Native app.

### Document the package

- If the package has special instructions or set up requirements, include them in the README file.
