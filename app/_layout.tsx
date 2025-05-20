import * as Sentry from "@sentry/react-native";
import { ThemeProvider } from "@shopify/restyle";
import { useFonts } from "expo-font";
import { Stack, SplashScreen } from "expo-router";
import { useCallback } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Box from "../components/Box";
import AppProviders from "../utils/providers/AppProviders";
import theme from "../utils/theme/restyleTheme";

Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  debug: false,
});

const RootLayout = () => {
  const insets = useSafeAreaInsets();

  const [fontsLoaded, fontError] = useFonts({
    "Inter-SemiBold": require("../assets/fonts/Inter-SemiBold.otf"),
    "Inter-SemiBold-Italic": require("../assets/fonts/Inter-SemiBold-Italic.otf"),
    "Inter-Medium": require("../assets/fonts/Inter-Medium.otf"),
    "Inter-Medium-Italic": require("../assets/fonts/Inter-Medium-Italic.otf"),
    "Inter-Regular": require("../assets/fonts/Inter-Regular.otf"),
    "Inter-Regular-Italic": require("../assets/fonts/Inter-Regular-Italic.otf"),
    "Syne-Medium": require("../assets/fonts/Syne-Medium.ttf"),
    "Syne-SemiBold": require("../assets/fonts/Syne-SemiBold.ttf"),
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  // Note:
  // in docs of expo navigating home, flower-list, flower-list/create should work without the /index part.
  // For now to correct the warning I added the /index part.
  // Correct: flower-list
  // Wrong: flower-list/index (fixes the warn)

  return (
    <AppProviders>
      <ThemeProvider theme={theme}>
        <Box
          flex={1}
          onLayout={onLayoutRootView}
          backgroundColor="elevation-background"
          style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
        >
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="home/index" />
            <Stack.Screen name="flower-list/index" />
            <Stack.Screen name="flower-list/create/index" options={{ headerShown: true }} />
            <Stack.Screen name="(tabs)" />
          </Stack>
        </Box>
      </ThemeProvider>
    </AppProviders>
  );
};

let AppEntryPoint = RootLayout;

const isStorybookEnabled = process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === "true";
if (isStorybookEnabled) {
  AppEntryPoint = require("../.storybook").default;
}

export default Sentry.wrap(AppEntryPoint);
