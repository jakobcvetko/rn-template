import type { StoryObj } from "@storybook/react";
import Card from "../card/Card";
import { withPadding } from "@/utils/storybook";
import Box from "../Box";

const meta = {
  title: "Card",
  component: Card,
  decorators: [withPadding()],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Regular: Story = {
  args: {
    variant: "regular",
    children: <Box style={{ height: 100 }} />,
  },
};

export const Elevated: Story = {
  args: {
    variant: "elevated",
    children: <Box style={{ height: 100 }} />,
  },
};
