# ButtonHero

Hero-style button with accent font, locked to the light theme primary color scheme. Built on top of `ButtonBase` with `data-theme="light"` forced, ensuring consistent appearance regardless of the app's current theme.

## Import

```tsx
import { ButtonHero, ButtonHeroSize } from "@metamask/design-system-react";
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | **required** | Button label content |
| `size` | `ButtonHeroSize` | `ButtonHeroSize.Lg` | Size of the button: `Sm` (32px), `Md` (40px), `Lg` (48px) |
| `isDisabled` | `boolean` | `false` | Disables the button |
| `isLoading` | `boolean` | `false` | Shows a loading spinner |
| `loadingText` | `string` | — | Text displayed while loading |
| `isFullWidth` | `boolean` | `false` | Makes the button span the full width of its container |
| `startIconName` | `IconName` | — | Icon displayed before the label |
| `endIconName` | `IconName` | — | Icon displayed after the label |
| `startAccessory` | `React.ReactNode` | — | Custom element before the label |
| `endAccessory` | `React.ReactNode` | — | Custom element after the label |
| `startIconProps` | `Partial<IconProps>` | — | Extra props for the start icon |
| `endIconProps` | `Partial<IconProps>` | — | Extra props for the end icon |
| `loadingIconProps` | `Partial<IconProps>` | — | Extra props for the loading icon |
| `loadingTextProps` | `Partial<TextProps>` | — | Extra props for the loading text |
| `textProps` | `Partial<TextProps>` | — | Extra props for the label Text component |
| `asChild` | `boolean` | `false` | Merges props onto the immediate child instead of rendering a `<button>` |
| `className` | `string` | — | Additional CSS classes (merged via `twMerge`) |
| `style` | `React.CSSProperties` | — | Inline styles |

`ButtonHeroSize` is an alias for `ButtonBaseSize` (`Sm`, `Md`, `Lg`).

## Basic Usage

```tsx
<ButtonHero>Get Started</ButtonHero>
```

## Sizes

```tsx
<ButtonHero size={ButtonHeroSize.Sm}>Small</ButtonHero>
<ButtonHero size={ButtonHeroSize.Md}>Medium</ButtonHero>
<ButtonHero size={ButtonHeroSize.Lg}>Large</ButtonHero>
```

## With Icons

```tsx
import { IconName } from "@metamask/design-system-react";

<ButtonHero startIconName={IconName.Add}>Add Item</ButtonHero>
<ButtonHero endIconName={IconName.Send}>Send</ButtonHero>
<ButtonHero startIconName={IconName.Send} endIconName={IconName.Star}>Transfer</ButtonHero>
```

## Disabled

```tsx
<ButtonHero isDisabled>Cannot Click</ButtonHero>
```

## Loading

```tsx
<ButtonHero isLoading>Submit</ButtonHero>
<ButtonHero isLoading loadingText="Submitting…">Submit</ButtonHero>
```

## Full Width

```tsx
<ButtonHero isFullWidth>Full Width Hero Button</ButtonHero>
```

## Gotchas

- ButtonHero always renders with `data-theme="light"`, so its colors are always the light-theme primary palette regardless of the app's active theme.
- When both `isDisabled` and `isLoading` are true, interactive states (hover/active) are suppressed.
- The loading state uses `bg-primary-default-pressed` as its background color.
- `ButtonHeroSize` is re-exported as an alias of `ButtonBaseSize` — they are the same enum.

## Related Components

- [ButtonBase](./ButtonBase.md) — The underlying base component that ButtonHero extends.
- [Button](./Button.md) — Multi-variant button (Primary, Secondary, Tertiary) for standard use cases.
- [ButtonIcon](./ButtonIcon.md) — Icon-only button variant.
