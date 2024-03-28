import AppProviders from "../src/utils/providers/AppProviders";
import type { Preview } from "@storybook/react";
import React from "react";
import Toastable from "react-native-toastable";

export const decorators = [
  (Story) => (
    <AppProviders>
      <Story />
      <Toastable />
    </AppProviders>
  ),
];

const preview: Preview = {
  decorators,
  parameters: {
    backgrounds: {
      default: "plain",
      values: [
        { name: "plain", value: "white" },
        { name: "warm", value: "hotpink" },
        { name: "cool", value: "deepskyblue" },
      ],
    },
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
