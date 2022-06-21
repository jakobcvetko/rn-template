## Native

Sometimes a React Native app needs to access a native platform API that is not available by default in JavaScript, for example the native APIs to access Apple or Google Pay. Maybe you want to reuse some existing Swift, Java or Kotlin libraries without having to re-implement it in JavaScript, or write some high performance, multi-threaded code for things like image processing.

- Since creating a native module is a large undertaking, make sure to first check if there is a [well-maintained NPM package](https://reactnative.directory/) that already solves your problem before creating a new one.

- Keep in mind that if you are designing an application for both Android and iOS, you'll need to create a native part for each of the platforms. You'll need to eject from the Expo Managed workflow in order to access the ios and android folders.

- [**Android native modules**](https://reactnative.dev/docs/native-modules-android)
- [**iOS native modules**](https://reactnative.dev/docs/native-modules-ios)
