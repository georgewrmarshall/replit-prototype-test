# MetaMask Design System Guide

## Overview

The MetaMask Design System is a React component library built on Tailwind CSS v3 with design tokens delivered as CSS custom properties. It enforces a component-first approach — always prefer design system components (Box, Text, Button) over raw HTML elements with Tailwind classes.

## Setup & Installation

### Package Architecture

| Package | Purpose |
|---------|---------|
| `@metamask/design-tokens` | CSS custom properties for colors, typography, shadows. Exports `styles.css` |
| `@metamask/design-system-tailwind-preset` | Tailwind v3 preset mapping design tokens to utility classes |
| `@metamask/design-system-react` | React components (Box, Text, Button, Icon, etc.) |
| `@metamask/design-system-shared` | Shared types and constants across platforms |

### Installation

Use the conversion script for new artifacts:
```bash
bash .agents/skills/metamask-design-system/scripts/convert-to-metamask-design-system.sh artifacts/<slug>
```

Or install manually with pinned versions:
```bash
pnpm add --filter "<package-name>" \
  @metamask/design-system-react@0.14.0 \
  @metamask/design-system-shared@0.7.0 \
  @metamask/design-tokens@8.3.0 \
  @metamask/design-system-tailwind-preset@0.6.1 \
  @metamask/utils@11.11.0 \
  tailwindcss@3.4.17 \
  postcss@8.4.47 \
  autoprefixer@10.4.20
```

### pnpm Workspace Quirks

- Install Tailwind v3 explicitly (`tailwindcss@3.4.17`) to avoid the workspace catalog's v4
- Install `postcss` and `autoprefixer` alongside for the PostCSS pipeline
- The `@tailwindcss/vite` plugin must NOT be used — it's for Tailwind v4 only
- PostCSS config MUST use `.cjs` extension and `path.resolve(__dirname, 'node_modules/tailwindcss')` to force resolution of the local v3
- Tailwind config MUST also use `.cjs` extension for the same ESM compatibility reason

### Tailwind v3 Configuration

This design system requires **Tailwind CSS v3** (NOT v4). The workspace catalog provides v4, so each artifact needs its own v3 installation.

**tailwind.config.cjs:**
```js
const designSystemPreset = require('@metamask/design-system-tailwind-preset');

module.exports = {
  presets: [designSystemPreset],
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/@metamask/design-system-react/dist/**/*.{mjs,cjs}',
  ],
  plugins: [],
};
```

The preset provides all design token colors, font sizes, and font weights via `theme.extend`. Do NOT add a top-level `theme` block — it would override the preset values. The `node_modules` content path is required so Tailwind scans the design system components for class names.

**postcss.config.cjs** (MUST use `.cjs` extension since `package.json` has `"type": "module"`):
```js
const path = require('path');

module.exports = {
  plugins: {
    [path.resolve(__dirname, 'node_modules/tailwindcss')]: {},
    autoprefixer: {},
  },
};
```

The `path.resolve` trick is critical — without it, PostCSS resolves the workspace-level Tailwind v4 instead of the locally-installed v3.

### Vite Configuration

Do NOT use `@tailwindcss/vite` plugin (that's for Tailwind v4). Use PostCSS-based approach instead. Just include `postcss.config.cjs` and Vite will pick it up automatically.

After running the conversion script, also strip the `tailwindcss()` plugin call and its import from `vite.config.ts` if present.

### Build Environment

Builds require `PORT` and `BASE_PATH` environment variables (set automatically by workflows at runtime). For local/manual builds:
```bash
PORT=3000 BASE_PATH=/base-app/ pnpm --filter @workspace/base-app run build
```

### Peer Dependency Notes

- `@metamask/design-system-react` expects React ^17 or ^18. React 19 works but triggers peer dependency warnings
- `@metamask/design-system-tailwind-preset` requires Tailwind CSS ^3.0.0
- `@metamask/design-tokens` has no React peer dependency

## CSS & Theming

### CSS Import Order (MUST be first in main.tsx)
```tsx
import '@metamask/design-tokens/styles.css';
import './index.css'; // Contains @tailwind directives
```

The `styles.css` from design-tokens defines all CSS custom properties (brand colors, theme colors, typography, shadows). It MUST be imported before any Tailwind CSS.

**index.css** (Tailwind v3 directives):
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Theming (Light/Dark)

Themes are activated by CSS class on a parent element:
- Light: `<div className="light">` or `:root` (default)
- Dark: `<div className="dark">`

The design tokens CSS defines variables under `:root` / `.light` for light theme and `.dark` for dark theme.

### Color Token Reference

**Background Colors (BoxBackgroundColor):**
- BackgroundDefault, BackgroundAlternative, BackgroundSection, BackgroundSubsection, BackgroundMuted
- PrimaryDefault, PrimaryAlternative, PrimaryMuted, PrimaryInverse
- ErrorDefault, ErrorMuted, ErrorInverse
- WarningDefault, WarningMuted, WarningInverse
- SuccessDefault, SuccessMuted, SuccessInverse
- InfoDefault, InfoMuted, InfoInverse

**Text Colors (TextColor):**
- TextDefault, TextAlternative, TextMuted
- PrimaryDefault, PrimaryInverse
- ErrorDefault, ErrorInverse
- WarningDefault, WarningInverse
- SuccessDefault, SuccessInverse
- InfoDefault, InfoInverse

**Icon Colors (IconColor):**
- IconDefault, IconAlternative, IconMuted
- PrimaryDefault, PrimaryInverse
- ErrorDefault, SuccessDefault, WarningDefault, InfoDefault

**Border Colors (BoxBorderColor):**
- BorderDefault, BorderMuted
- PrimaryDefault, ErrorDefault, WarningDefault, SuccessDefault, InfoDefault

### Typography Scale

Small screen variants (prefix `s-`): Used by default in the Text component
- `display-lg`: 2.5rem/3.125rem bold
- `display-md`: 2rem/2.5rem bold
- `heading-lg`: 1.5rem/2rem bold
- `heading-md`: 1.25rem/1.5rem bold
- `heading-sm`: 1rem/1.5rem bold
- `body-lg`: 1.25rem/1.5rem regular
- `body-md`: 1rem/1.5rem regular
- `body-sm`: 0.875rem/1.375rem regular
- `body-xs`: 0.75rem/1.25rem regular

## Provider Configuration

No provider wrapping is required. The design system is CSS-driven — themes are activated by adding the `light` or `dark` class to a parent element. There is no React context provider needed.

Typical root structure:
```tsx
<div className="light">
  <Box backgroundColor={BoxBackgroundColor.BackgroundDefault} className="min-h-screen">
    {/* app content */}
  </Box>
</div>
```

## Common Pitfalls

1. **Tailwind v4 vs v3**: The workspace catalog provides Tailwind v4. The design system requires v3. Always pin `tailwindcss@3.4.17` and use `.cjs` config files with `path.resolve` for PostCSS.

2. **CSS import order**: `@metamask/design-tokens/styles.css` MUST be imported before `./index.css` in `main.tsx`. Reversing this breaks all design token colors.

3. **`@tailwindcss/vite` plugin**: Must be removed from `vite.config.ts`. It's for Tailwind v4 only and conflicts with the v3 PostCSS pipeline.

4. **Top-level `theme` in Tailwind config**: Adding a `theme` block (instead of `theme.extend`) overrides the design system preset values. Only use `theme.extend` if you need custom additions.

5. **Missing `node_modules` content path**: The Tailwind config must include `./node_modules/@metamask/design-system-react/dist/**/*.{mjs,cjs}` in `content` so Tailwind generates classes used by the design system components.

6. **ESM config files**: `package.json` uses `"type": "module"`, so Tailwind and PostCSS configs must use `.cjs` extension to avoid ESM parsing errors.

7. **Raw HTML instead of components**: Never use `<div>`, `<span>`, `<p>`, `<h1>`, etc. directly for layout or content. Use `Box` and `Text` instead. Exception: a single top-level `<div className="light">` or `<div className="dark">` wrapper is allowed for theme activation. Never use default Tailwind colors (`bg-blue-500`). Use design token enums.

8. **Arbitrary values**: Never use Tailwind arbitrary values (`bg-[#4459ff]`, `p-[16px]`). Use design system props and token values.

9. **Scaffold cleanup**: After running the conversion script, remove leftover scaffold directories (`src/components/ui/`, `src/lib/utils.ts`, `src/pages/not-found.tsx`) and scaffold packages (radix-ui, lucide-react, etc.).

## Component-Specific Tips

### Box (Layout Primitive)
```tsx
import { Box, BoxFlexDirection, BoxAlignItems, BoxJustifyContent, BoxBackgroundColor } from '@metamask/design-system-react';

<Box
  flexDirection={BoxFlexDirection.Column}
  alignItems={BoxAlignItems.Center}
  justifyContent={BoxJustifyContent.Center}
  backgroundColor={BoxBackgroundColor.BackgroundDefault}
  padding={4}
  gap={2}
>
  {children}
</Box>
```

- **Spacing**: Props like `padding`, `margin`, `gap` accept values 0-12, mapping to 0px-48px.
- **asChild**: Renders children as the root element (polymorphism via Radix Slot):
  ```tsx
  <Box asChild>
    <button onClick={handleClick}>Click me</button>
  </Box>
  ```
- Use `className` for styles not covered by props (e.g., `flex-1`, `rounded-lg`, `hover:bg-hover`).

### Text (Typography Primitive)
```tsx
import { Text, TextVariant, TextColor, FontWeight, FontFamily } from '@metamask/design-system-react';

<Text variant={TextVariant.HeadingMd} color={TextColor.TextDefault}>
  Heading
</Text>

<Text variant={TextVariant.BodySm} color={TextColor.TextAlternative} fontWeight={FontWeight.Medium}>
  Body text
</Text>
```

- **Variants**: DisplayLg, DisplayMd, HeadingLg, HeadingMd, HeadingSm, BodyLg, BodyMd, BodySm, BodyXs, PageHeading, SectionHeading, ButtonLabelMd, ButtonLabelLg, AmountDisplayLg
- **Font Families**: Default (Geist), Accent (MMSans), Hero (MMPoly)
- Use `className` for margin/spacing (e.g., `className="mt-4"`).

### Button
```tsx
import { Button, ButtonVariant, ButtonSize, IconName } from '@metamask/design-system-react';

<Button variant={ButtonVariant.Primary} size={ButtonSize.Md}>
  Primary Action
</Button>

<Button variant={ButtonVariant.Secondary} size={ButtonSize.Sm}>
  Secondary
</Button>

<Button variant={ButtonVariant.Tertiary}>
  Tertiary
</Button>
```

### Icon
```tsx
import { Icon, IconName, IconSize, IconColor } from '@metamask/design-system-react';

<Icon name={IconName.Search} size={IconSize.Md} color={IconColor.IconDefault} />
```

- 250+ icons available via the `IconName` enum.
- Sizes: Xs(12px), Sm(16px), Md(20px), Lg(24px), Xl(32px).

### className for Unsupported Props

When a component prop doesn't exist for a style, use `className` with design-token Tailwind utilities:
```tsx
<Text variant={TextVariant.BodyMd} className="mt-4">
  Text with top margin
</Text>

<Box className="flex-1 rounded-lg hover:bg-hover">
  Interactive box
</Box>
```

### Component-First Rules

**ALWAYS use design system components:**
```tsx
// WRONG
<div className="rounded-lg bg-alternative flex-1 p-4">
  <span className="text-default text-s-body-md">Content</span>
</div>

// CORRECT
<Box
  backgroundColor={BoxBackgroundColor.BackgroundAlternative}
  padding={4}
  className="flex-1 rounded-lg"
>
  <Text variant={TextVariant.BodyMd}>Content</Text>
</Box>
```

**ALWAYS use design token colors:**
```tsx
// WRONG - default Tailwind colors
<div className="bg-blue-500 text-gray-700">

// CORRECT - design token colors
<Box backgroundColor={BoxBackgroundColor.PrimaryDefault}>
  <Text color={TextColor.TextDefault}>Content</Text>
</Box>
```

**NEVER use arbitrary values:**
```tsx
// WRONG
<div className="bg-[#4459ff] p-[16px]">

// CORRECT
<Box backgroundColor={BoxBackgroundColor.PrimaryDefault} padding={4}>
```
