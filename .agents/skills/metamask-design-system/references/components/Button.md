# Button

Multi-variant button component that delegates to `ButtonPrimary`, `ButtonSecondary`, or `ButtonTertiary` based on the `variant` prop. Built on top of `ButtonBase`.

## Import

```tsx
import {
  Button,
  ButtonVariant,
  ButtonSize,
} from "@metamask/design-system-react";
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | **(required)** | Content rendered inside the button |
| `variant` | `ButtonVariant` | `ButtonVariant.Primary` | Visual variant: `Primary`, `Secondary`, `Tertiary` |
| `size` | `ButtonSize` | `ButtonSize.Lg` | Button size: `Sm` (32px), `Md` (40px), `Lg` (48px) |
| `isDisabled` | `boolean` | `false` | Disables the button |
| `isLoading` | `boolean` | `false` | Shows a loading spinner |
| `loadingText` | `string` | – | Text displayed during loading state |
| `loadingTextProps` | `Partial<TextProps>` | – | Props passed to the loading text component |
| `loadingIconProps` | `Partial<IconProps>` | – | Props passed to the loading icon |
| `isDanger` | `boolean` | `false` | Applies error/danger styling |
| `isInverse` | `boolean` | `false` | Applies inverse/dark-background styling |
| `isFullWidth` | `boolean` | `false` | Makes the button fill its container width |
| `startIconName` | `IconName` | – | Icon shown at the start of the button |
| `startIconProps` | `Partial<IconProps>` | – | Additional props for the start icon |
| `startAccessory` | `React.ReactNode` | – | Custom element at the start of the button |
| `endIconName` | `IconName` | – | Icon shown at the end of the button |
| `endIconProps` | `Partial<IconProps>` | – | Additional props for the end icon |
| `endAccessory` | `React.ReactNode` | – | Custom element at the end of the button |
| `asChild` | `boolean` | `false` | Merges props onto immediate child instead of rendering `<button>` (Radix Slot) |
| `textProps` | `Partial<TextProps>` | – | Props passed to the inner Text component when children is a string |
| `className` | `string` | – | Additional CSS classes (merged via twMerge) |
| `style` | `React.CSSProperties` | – | Inline styles (use sparingly) |

Also supports standard button HTML attributes (`onClick`, `type`, `name`, etc.) and ARIA attributes (`aria-label`, `aria-pressed`, `aria-expanded`, `aria-controls`, `aria-haspopup`, `aria-labelledby`, `aria-describedby`).

## Basic Usage

```tsx
<Button>Click Me</Button>
```

## Variants

```tsx
<Button variant={ButtonVariant.Primary}>Primary</Button>
<Button variant={ButtonVariant.Secondary}>Secondary</Button>
<Button variant={ButtonVariant.Tertiary}>Tertiary</Button>
```

## Sizes

```tsx
<Button size={ButtonSize.Sm}>Small (32px)</Button>
<Button size={ButtonSize.Md}>Medium (40px)</Button>
<Button size={ButtonSize.Lg}>Large (48px)</Button>
```

## With Icons

```tsx
import { IconName } from "@metamask/design-system-react";

<Button startIconName={IconName.Add}>Add Item</Button>
<Button endIconName={IconName.Arrow2Right}>Next</Button>
<Button startIconName={IconName.Send} endIconName={IconName.Arrow2Right}>
  Send
</Button>
```

## States

```tsx
<Button isDisabled>Disabled</Button>
<Button isLoading>Loading</Button>
<Button isLoading loadingText="Submitting...">Submit</Button>
<Button isDanger>Delete</Button>
<Button isInverse>Inverse</Button>
```

## Full Width

```tsx
<Button isFullWidth>Full Width</Button>
```

## Polymorphism with asChild

```tsx
<Button asChild>
  <a href="/page">Link styled as Button</a>
</Button>
```

## Related Components

- **ButtonBase** – Low-level base component that Button delegates to. Use only for custom button variants.
- **ButtonIcon** – Icon-only button (no text label).
- **ButtonHero** – Hero-style button with accent font.
- **ButtonFilter** – Filter/chip toggle button.
- **TextButton** – Inline text link/button sized to match body text.

## Gotchas

- Default size is `Lg` (48px), not `Md`. Set `size={ButtonSize.Md}` explicitly if you need the medium size.
- `isDanger` and `isInverse` are props on the variant sub-components (`ButtonPrimary`, `ButtonSecondary`, `ButtonTertiary`), not on `ButtonBase` itself. They are available through the `Button` wrapper via union types.
- The `variant` prop defaults to `ButtonVariant.Primary` when omitted.
- When using `asChild`, the child element receives all button props including styling classes.
