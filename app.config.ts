import { ExpoConfig } from "expo/config";

const config: ExpoConfig = {
  name: "react-native-template",
  slug: "react-native-template",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "light",
  splash: {
    image: "./assets/splash.png",
    resizeMode: "contain",
    backgroundColor: "#ffffff",
  },
  assetBundlePatterns: ["**/*"],
  ios: {
    supportsTablet: true,
    bundleIdentifier: "", // TODO: add iOS bundle identifier
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#FFFFFF",
    },
    package: "", // TODO: add Android package name
  },
  extra: {
    eas: {
      projectId: "", // TODO: run `eas init` and paste the project ID here
    },
  },
  experiments: {
    tsconfigPaths: true,
  },
  plugins: ["sentry-expo"],
  // hooks: {
  //   postPublish: [
  //     {
  //       file: "sentry-expo/upload-sourcemaps",
  //       config: {
  //         organization: process.env.SENTRY_ORG,
  //         project: process.env.SENTRY_PROJECT,
  //       },
  //     },
  //   ],
  // },
};

export default config;
