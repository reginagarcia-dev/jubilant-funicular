# GDS

Garcia Design System — a React component library with CSS variable tokens and CSS Modules.

## Stack

- **React + TypeScript**
- **Vite** (library mode)
- **CSS variables** for tokens / theming
- **CSS Modules** for components
- **Storybook** for docs

## Quick start

```bash
npm install
npm run dev        # Storybook at http://localhost:6006
npm run build      # Library → dist/
npm run lint       # Typecheck
```

## Usage

```tsx
import { Button, Text, Input } from "gds";
import "gds/tokens.css";
import "gds/style.css";

export function Example() {
  return (
    <div data-gds-theme="light">
      <Text as="h1" variant="title">
        Hello
      </Text>
      <Input label="Name" placeholder="Ada" />
      <Button>Continue</Button>
    </div>
  );
}
```

Force a theme with `data-gds-theme="light"` or `"dark"` on a parent. Without it, semantic colors follow `prefers-color-scheme`.

## Package layout

```
src/
  tokens/          # CSS variables + JS token map
  components/
    Button/
    Text/
    Input/
  index.ts         # public API
```

## Next ideas

- Form primitives (Checkbox, Select)
- Layout helpers (Stack, Cluster)
- Icon set
- Publish to npm / private registry
