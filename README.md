# React Native Template

- This template allow you to get quickly started with React Native. See [guidelines](https://wiki.povio.com/delivery/engineering/javascript/react-native) for instructions.

# Getting started

1. Copy the environment variables from `.env.example` to `.env` file and add your own values
2. Set the `ios.bundleIdentifier`, `android.package` and `eas.projectId`
   in the app.config.ts file. If you don't have an EAS project yet, you can create one with `eas init`.

# Project structure template

```
├── components/
├── constants/
├── hooks/
├── modules/
│   ├── [moduleName]/
│   │   ├── components/
│   │   ├── api/
│   │   ├── hooks/
│   │   ├── screens/
│   │   ├── slices/
│   │   ├── types/
│   │   └── utils/
├── navigation/
│   ├── stacks/
│   ├── types/
├── types/
├── utils/
```

- `components` - re-usable common components
- `constants` - global constants (url links, etc)
- `hooks` - general helper hooks
- `modules` - specific functionalities grouped in one place. All necessary functions and other functionalities that belong to a specific module are grouped inside module folder.
- `navigation` - navigation setup
- `types` - custom Typescript types
- `utils` - general helper functions, theme, api, Redux

# Sentry

To enable Sentry, you can uncomment the organization and project definition in the `@sentry/react-native/expo` Expo plugin in the `app.config.ts` file.

You'll need to create a Sentry project and add `SENTRY_PROJECT`, `SENTRY_ORG` environment variable in the eas.json file as well as add `SENTRY_AUTH_TOKEN` secret to the EAS dashboard. More info [here](https://docs.expo.dev/guides/using-sentry/).

# Support

If you have any questions or suggestions for this repo, feel free to create an issue [here](https://github.com/poviolabs/react-native-template/issues/new/choose).
