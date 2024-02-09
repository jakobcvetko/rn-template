import type { StoryObj } from "@storybook/react";
import { withPadding } from "@/utils/storybook";
import Button from "./Button";

const meta = {
  title: "Button",
  decorators: [withPadding()],
  component: Button,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    label: "Hello World",
    variant: "primary",
  },
};

export const Secondary: Story = {
  args: {
    label: "Hello World",
    variant: "secondary",
  },
};
