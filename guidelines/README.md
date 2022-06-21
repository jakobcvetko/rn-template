# React Native Templates Guidelines

React Native is our main choice for cross-platform mobile development. It's not hard to grasp if you are already familiar with React. We'll focus on the main benefits of React Native and how Expo can help with the development.

### React, React Native and Expo

- Some of the main differences between using **React for web development** and using React Native for **developing mobile apps** is that React Native runs JS code in the mobile app and uses native platform views for the UI.
- **Expo** is a set of tools and services built around React Native and native platforms that help you develop, build, deploy React Native apps.

### Expo and Expo Application Services (EAS)

- We are using the **managed workflow** from Expo, where you only write TypeScript code and Expo tools and services take care of everything else for you. You will develop your app in the Expo Go application, which can be downloaded from the app stores.

- We are heavily leveraging the EAS to build and deploy our apps. We suggest to the clients to upgrade to the [Production plan](https://expo.dev/pricing), which includes concurent builds and better support.

### When to choose plain React Native setup?

With the managed Expo workflow and the introduction of **expo-dev-client**, you can add any Expo or 3rd party React Native package to the project. More info about expo-dev-client can be found [here](./ExpoDevClient.md). There is almost no need to eject the app, except if you need write your own native module (Kotlin and Swift code).

## Guidelines

- [Packages](./Packages.md)
- [Tooling](./Tooling.md)
- [Publishing to store](./Publishing.md)
- [Performance](./Performance.md)
- [Native code](./Native.md)
- [Resources](./Resources.md)
- [Expo Dev Client](./ExpoDevClient.md)

## Setting up a new project

Copy the root to a new project, along with the guidelines.

## Template Maintainers

Janez Čadež

- email: janez.cadez(at)povio.com
- github: https://github.com/jamzi
