import type { Meta, StoryObj } from "@storybook/react";
import { Text } from "./Text";

const meta: Meta<typeof Text> = {
  title: "Components/Text",
  component: Text,
  args: {
    children: "The quick brown fox jumps over the lazy dog.",
    variant: "body",
    tone: "default",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["display", "title", "heading", "body", "label", "caption"],
    },
    tone: {
      control: "select",
      options: ["default", "muted", "brand", "danger"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Body: Story = {};

export const Scale: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <Text as="h1" variant="display">
        Display
      </Text>
      <Text as="h2" variant="title">
        Title
      </Text>
      <Text as="h3" variant="heading">
        Heading
      </Text>
      <Text variant="body">Body text for longer reading.</Text>
      <Text variant="label">Label</Text>
      <Text variant="caption" tone="muted">
        Caption / helper text
      </Text>
    </div>
  ),
};

export const Muted: Story = {
  args: { tone: "muted" },
};
