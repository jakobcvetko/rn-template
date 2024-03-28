import AsyncStorage from "@react-native-async-storage/async-storage";
import { view } from "./storybook.requires";
import { useFonts } from "expo-font";

import React from "react";

const StorybookUIRoot = view.getStorybookUI({
  storage: {
    getItem: AsyncStorage.getItem,
    setItem: AsyncStorage.setItem,
  },
  isSplitPanelVisible: true,
  shouldPersistSelection: true,
});

const Storybook = () => {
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

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return <StorybookUIRoot />;
};

export default Storybook;
