# AvatarBase

Base avatar component with configurable size and shape. Serves as the foundation for all specialized avatar components (AvatarAccount, AvatarFavicon, AvatarIcon, AvatarNetwork, AvatarToken).

## Import

```tsx
import {
  AvatarBase,
  AvatarBaseSize,
  AvatarBaseShape,
} from "@metamask/design-system-react";
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `AvatarBaseSize` | `AvatarBaseSize.Md` | Controls the size of the avatar. |
| `shape` | `AvatarBaseShape` | `AvatarBaseShape.Circle` | Controls the shape (circle or square). |
| `fallbackText` | `string` | — | Text displayed when no children are provided. Takes precedence over `children`. Rendered uppercase via the `Text` component. |
| `fallbackTextProps` | `Partial<HTMLSpanAttributes & TextProps>` | — | Props forwarded to the inner `Text` component when `fallbackText` is used. |
| `hasBorder` | `boolean` | `false` | Adds a border around the avatar. Increases the outer dimensions slightly (e.g. Md goes from 32px to 34px). For internal use by wrapper components. |
| `asChild` | `boolean` | `false` | When true, merges props onto its immediate child via Radix `Slot` instead of rendering a `<div>`. |
| `children` | `ReactNode` | — | Content rendered inside the avatar (e.g. an `<img>` or emoji). Ignored when `fallbackText` is set. |
| `className` | `string` | — | Additional Tailwind classes merged via `twMerge`. |
| `data-testid` | `string` | — | Test ID for querying in tests. |

All standard `div` HTML attributes are also accepted and spread onto the root element.

## Sizes

| Value | Constant | Dimensions |
|-------|----------|-----------|
| `"xs"` | `AvatarBaseSize.Xs` | 16×16 px |
| `"sm"` | `AvatarBaseSize.Sm` | 24×24 px |
| `"md"` | `AvatarBaseSize.Md` | 32×32 px |
| `"lg"` | `AvatarBaseSize.Lg` | 40×40 px |
| `"xl"` | `AvatarBaseSize.Xl` | 48×48 px |

## Shapes

| Value | Constant | Description |
|-------|----------|-------------|
| `"circle"` | `AvatarBaseShape.Circle` | Fully rounded (`rounded-full`) |
| `"square"` | `AvatarBaseShape.Square` | Rounded corners that scale with size (Xs: `rounded-sm`, Sm: `rounded-md`, Md: `rounded-lg`, Lg: `rounded-[10px]`, Xl: `rounded-xl`) |

## Basic Usage

```tsx
<AvatarBase fallbackText="A" />
```

## Variant Examples

### Sizes

```tsx
<AvatarBase size={AvatarBaseSize.Xs} fallbackText="Xs" />
<AvatarBase size={AvatarBaseSize.Sm} fallbackText="Sm" />
<AvatarBase size={AvatarBaseSize.Md} fallbackText="Md" />
<AvatarBase size={AvatarBaseSize.Lg} fallbackText="Lg" />
<AvatarBase size={AvatarBaseSize.Xl} fallbackText="Xl" />
```

### Shapes

```tsx
<AvatarBase shape={AvatarBaseShape.Circle} fallbackText="C" />
<AvatarBase shape={AvatarBaseShape.Square} fallbackText="S" />
```

### With Border

```tsx
<AvatarBase hasBorder fallbackText="B" size={AvatarBaseSize.Lg} />
```

### With Image Content

```tsx
<AvatarBase size={AvatarBaseSize.Lg}>
  <img src="/token-logo.png" alt="Token" style={{ width: "100%", height: "100%" }} />
</AvatarBase>
```

### With Emoji Content

```tsx
<AvatarBase size={AvatarBaseSize.Lg}>
  🦊
</AvatarBase>
```

## Related Components

- **AvatarAccount** — Renders a blockie or jazzicon for Ethereum addresses. Uses AvatarBase internally.
- **AvatarFavicon** — Displays a favicon/image for dApps. Uses AvatarBase internally.
- **AvatarIcon** — Icon-based avatar with severity color backgrounds. Uses AvatarBase internally.
- **AvatarNetwork** — Displays a network logo. Uses AvatarBase internally with square shape.
- **AvatarToken** — Displays a token logo. Uses AvatarBase internally.
- **AvatarGroup** — Groups multiple avatars with an overflow count indicator.
- **BadgeWrapper** — Can wrap an avatar and overlay a badge on it.

## Gotchas

- When `fallbackText` is provided, it always takes precedence over `children`.
- The `fallbackText` is automatically uppercased and rendered with `TextVariant.BodySm`, `FontWeight.Medium`, and `TextColor.TextMuted`.
- The `hasBorder` prop increases the avatar's outer dimensions by adding a border. This is primarily for internal use by composed avatar components (e.g. when used inside `AvatarGroup` or `BadgeWrapper`).
- Square shapes have size-dependent border radii — they are not sharp corners.
- The background color is `bg-section` (maps to the `--color-background-section` design token), which adapts to light/dark themes.
