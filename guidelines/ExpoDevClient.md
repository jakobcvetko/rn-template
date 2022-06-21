## Expo Dev Client

- We use expo-dev-client to develop our app in the Expo managed workflow while adding any React Native package.

- Follow the [Expo Dev Client docs](https://docs.expo.dev/development/getting-started/) to get started. You'll use dev client generated app instead of the Expo Go store app.

- iOS requires some additional configuration (creating device, registering device and provisioning your ad hoc profile). Android is simpler, just install the .apk and you are good to go.

- Good tip is to sign in in both Expo CLI locally and in the dev client app on the device/simulator. This will help you to find the development server more easily.

- You'll need to rebuild the Expo Dev Client on EAS when adding a new NPM package. We recommend setting up a separate branch that you can push to and it will generate three builds (iOS simulator, iOS device and Android).
