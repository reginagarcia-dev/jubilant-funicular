import type { Preview } from "@storybook/react";
import "../src/tokens/tokens.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "centered",
    backgrounds: {
      default: "surface",
      values: [
        { name: "surface", value: "var(--gds-color-bg)" },
        { name: "subtle", value: "var(--gds-color-bg-subtle)" },
      ],
    },
  },
  globalTypes: {
    theme: {
      description: "GDS color theme",
      defaultValue: "light",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme as string;
      return (
        <div
          data-gds-theme={theme}
          style={{
            fontFamily: "var(--gds-font-sans)",
            color: "var(--gds-color-fg)",
            background: "var(--gds-color-bg)",
            padding: "1.5rem",
            minWidth: "20rem",
          }}
        >
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
