import React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react-native";
import Card from "../card/Card";
import { withPadding } from "@/utils/storybook";

const componentMeta: ComponentMeta<typeof Card> = {
  title: "Card",
  component: Card,
  args: {},
  decorators: [withPadding()],
};

export default componentMeta;

export const Regular: ComponentStory<typeof Card> = (args) => (
  <Card {...args} variant="regular" />
);

export const Elevated: ComponentStory<typeof Card> = (args) => (
  <Card {...args} variant="elevated" />
);
