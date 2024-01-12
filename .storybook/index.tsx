import { getStorybookUI } from "@storybook/react-native";
import "./doctools";
import "./storybook.requires";

export const StorybookUIRoot = getStorybookUI({
  isSplitPanelVisible: true,
  shouldPersistSelection: true,
});

export default StorybookUIRoot;
