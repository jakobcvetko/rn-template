# React Native Templates Guidelines

React Native is our main choice for cross-platform mobile development. It's not hard to grasp if you are already familiar with React. We'll focus on the differences in React Native vs React and how Expo can help with React Native development.

### React, React Native and Expo

- Some of the main differences between using **React for web development** and using React Native for **developing mobile apps**. React Native runs JS code in the mobile app and uses native platform views for the UI.
- **Expo** is a set of tools and services built around React Native and native platforms that help you develop, build, deploy, and quickly iterate on iOS, Android from the same JavaScript/TypeScript codebase.

### Managed vs Bare Expo workflow

- With the **managed workflow** you only write JavaScript / TypeScript and Expo tools and services take care of everything else for you. It's possible to eject to the bare workflow at any point of the project.
- In the **bare workflow** you have full control over every aspect of the React Native project, and Expo tools and services are a little more limited.

### When to choose plain React Native setup?

If the project requires building native modules (Swift, Kotlin, Java), the plain React Native setup is a better choice.

## Guidelines

- [Packages](./Packages.md)
- [Tooling](./Tooling.md)
- [Publishing to store](./Publishing.md)
- [Performance](./Performance.md)
- [Native code](./Native.md)
- [Resources](./Resources.md)

## Setting up a new project

Copy the root to a new project, along with the guidelines.

## Template Maintainers

Janez Čadež

- email: janez.cadez(at)poviolabs.com
- github: https://github.com/jamzi
