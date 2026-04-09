# TextButton

Inline text link/button component. Renders as a styled `<button>` that looks like a text link. Sizes map to body text variants so the button matches surrounding prose. Supports inverse styling for dark backgrounds.

## Import

```tsx
import { TextButton, TextButtonSize } from "@metamask/design-system-react";
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | **required** | Button label content |
| `size` | `TextButtonSize` | `TextButtonSize.BodyMd` | Size of the text button — maps to body text variants |
| `isDisabled` | `boolean` | `false` | Disables the button (adds `opacity-50` and `cursor-not-allowed`) |
| `isInverse` | `boolean` | `false` | Applies inverse styling (light text for dark backgrounds) |
| `isFullWidth` | `boolean` | `false` | Makes the button span the full width of its container |
| `startIconName` | `IconName` | — | Icon displayed before the label |
| `startIconProps` | `Partial<IconProps>` | — | Additional props for the start icon |
| `endIconName` | `IconName` | — | Icon displayed after the label |
| `endIconProps` | `Partial<IconProps>` | — | Additional props for the end icon |
| `startAccessory` | `ReactNode` | — | Custom element before the label |
| `endAccessory` | `ReactNode` | — | Custom element after the label |
| `textProps` | `Partial<TextProps>` | — | Props forwarded to the inner Text component |
| `asChild` | `boolean` | `false` | Merges props onto the immediate child instead of rendering a `<button>` |
| `className` | `string` | — | Additional CSS classes |
| `style` | `CSSProperties` | — | Inline styles (use sparingly) |

### TextButtonSize Values

| Value | CSS | Maps to |
|-------|-----|---------|
| `TextButtonSize.BodyXs` | `body-xs` | `TextVariant.BodyXs` |
| `TextButtonSize.BodySm` | `body-sm` | `TextVariant.BodySm` |
| `TextButtonSize.BodyMd` | `body-md` | `TextVariant.BodyMd` (default) |
| `TextButtonSize.BodyLg` | `body-lg` | `TextVariant.BodyLg` |

## Basic Usage

```tsx
<TextButton>Learn more</TextButton>
```

## Sizes

```tsx
<TextButton size={TextButtonSize.BodyXs}>Extra Small</TextButton>
<TextButton size={TextButtonSize.BodySm}>Small</TextButton>
<TextButton size={TextButtonSize.BodyMd}>Medium (default)</TextButton>
<TextButton size={TextButtonSize.BodyLg}>Large</TextButton>
```

## Disabled

```tsx
<TextButton isDisabled>Cannot click</TextButton>
```

## Inverse (Dark Background)

```tsx
<div className="bg-primary-default p-4">
  <TextButton isInverse>Light text on dark</TextButton>
</div>
```

## With Icons

```tsx
import { IconName } from "@metamask/design-system-react";

<TextButton startIconName={IconName.Add}>Add item</TextButton>
<TextButton endIconName={IconName.ArrowRight}>View details</TextButton>
```

## As a Link (asChild)

Use `asChild` to render as an `<a>` tag while preserving TextButton styling:

```tsx
<TextButton asChild>
  <a href="https://metamask.io" target="_blank" rel="noopener noreferrer">
    Visit MetaMask
  </a>
</TextButton>
```

## Inline with Text

Match the surrounding text size so the button blends naturally:

```tsx
<p>
  By continuing, you agree to our{" "}
  <TextButton size={TextButtonSize.BodySm}>Terms of Service</TextButton>.
</p>
```

## Key Differences from Other Button Components

- **No loading state** — `isLoading`, `loadingIconProps`, and `loadingTextProps` are omitted from ButtonBase.
- **Size uses TextButtonSize** (body text sizes) instead of ButtonBaseSize (pixel heights).
- **Transparent background** with no padding or height — designed to sit inline with text.
- **Hover shows underline** instead of background color change.
- **Supports `isInverse`** for use on dark backgrounds (not available on other button variants).

## Related Components

- [ButtonBase](./ButtonBase.md) — base button that TextButton extends (minus loading props)
- [Button](./Button.md) — standard button with Primary/Secondary/Tertiary variants
- [ButtonHero](./ButtonHero.md) — hero-style accent button
- [ButtonIcon](./ButtonIcon.md) — icon-only button
