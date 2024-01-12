import React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react-native";
import Button from "./Button";
import { withPadding } from "@/utils/storybook";

const componentMeta: ComponentMeta<typeof Button> = {
  title: "Button",
  component: Button,
  args: {
    label: "Hello world",
  },
  decorators: [withPadding()],
};

export default componentMeta;

export const Primary: ComponentStory<typeof Button> = (args) => (
  <Button {...args} variant="primary" />
);

export const Secondary: ComponentStory<typeof Button> = (args) => (
  <Button {...args} variant="secondary" />
);
