import * as Sentry from "@sentry/react-native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useCallback } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toastable from "react-native-toastable";

import Box from "@/components/Box";
import { RootNavigator } from "@/navigation/RootNavigator";
import AppProviders from "@/utils/providers/AppProviders";

Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  debug: false,
});

const App = () => {
  const insets = useSafeAreaInsets();
  const [fontsLoaded, fontError] = useFonts({
    "Inter-SemiBold": require("./assets/fonts/Inter-SemiBold.otf"),
    "Inter-SemiBold-Italic": require("./assets/fonts/Inter-SemiBold-Italic.otf"),
    "Inter-Medium": require("./assets/fonts/Inter-Medium.otf"),
    "Inter-Medium-Italic": require("./assets/fonts/Inter-Medium-Italic.otf"),
    "Inter-Regular": require("./assets/fonts/Inter-Regular.otf"),
    "Inter-Regular-Italic": require("./assets/fonts/Inter-Regular-Italic.otf"),
    "Syne-Medium": require("./assets/fonts/Syne-Medium.ttf"),
    "Syne-SemiBold": require("./assets/fonts/Syne-SemiBold.ttf"),
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <Box
      flex={1}
      onLayout={onLayoutRootView}
      backgroundColor="elevation-background"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <RootNavigator />
      <Toastable />
    </Box>
  );
};

const AppWrapper = () => {
  return (
    <AppProviders>
      <App />
    </AppProviders>
  );
};

let AppEntryPoint = AppWrapper;

const isStorybookEnabled = process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === "true";
if (isStorybookEnabled) {
  AppEntryPoint = require("./.storybook").default;
}

export default Sentry.wrap(AppEntryPoint);
