import { ExpoConfig } from "expo/config";

let EnvConfig = {
  apiUrl: "https://api.local.com",
};

if (process.env.APP_ENV === "staging") {
  EnvConfig.apiUrl = "https://api.staging.com";
} else if (process.env.APP_ENV === "production") {
  EnvConfig.apiUrl = "https://api.production.com";
}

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
    ...EnvConfig,
    eas: {
      projectId: "", // TODO: run `eas init` and paste the project ID here
    },
  },
};

export default config;
