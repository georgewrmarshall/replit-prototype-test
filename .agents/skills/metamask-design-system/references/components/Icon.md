# Icon

SVG icon component rendering from a set of 250+ built-in icons. Supports configurable size, color, and custom styling.

## Import

```tsx
import { Icon, IconName, IconSize, IconColor } from "@metamask/design-system-react";
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `IconName` | **(required)** | Which icon to render from the icon set (250+ options) |
| `size` | `IconSize` | `IconSize.Md` | Controls the size of the icon |
| `color` | `IconColor` | `IconColor.IconDefault` | Sets the color using predefined theme colors |
| `className` | `string` | `undefined` | Additional CSS classes merged via `twMerge` |
| `style` | `React.CSSProperties` | `undefined` | Inline styles (use sparingly) |
| `data-testid` | `string` | `undefined` | Test ID for testing |

The component also accepts all SVG element props via `SVGProps<SVGElementProps>`.

## Sizes

| Value | Enum | Pixels |
|-------|------|--------|
| `xs` | `IconSize.Xs` | 12px |
| `sm` | `IconSize.Sm` | 16px |
| `md` | `IconSize.Md` | 20px (default) |
| `lg` | `IconSize.Lg` | 24px |
| `xl` | `IconSize.Xl` | 32px |

## Colors

| Enum Value | CSS Class | Description |
|------------|-----------|-------------|
| `IconColor.IconDefault` | `text-icon-default` | Default neutral icons |
| `IconColor.IconAlternative` | `text-icon-alternative` | Softer neutral icons |
| `IconColor.IconMuted` | `text-icon-muted` | Weakest contrast (not accessible) |
| `IconColor.OverlayInverse` | `text-overlay-inverse` | On top of overlay/alternative |
| `IconColor.PrimaryDefault` | `text-primary-default` | Interactive, active, selected |
| `IconColor.PrimaryInverse` | `text-primary-inverse` | On top of primary/default |
| `IconColor.ErrorDefault` | `text-error-default` | Critical alert semantic |
| `IconColor.ErrorInverse` | `text-error-inverse` | On top of error/default |
| `IconColor.SuccessDefault` | `text-success-default` | Positive semantic |
| `IconColor.SuccessInverse` | `text-success-inverse` | On top of success/default |
| `IconColor.WarningDefault` | `text-warning-default` | Caution alert semantic |
| `IconColor.WarningInverse` | `text-warning-inverse` | On top of warning/default |
| `IconColor.InfoDefault` | `text-info-default` | Informational read-only |
| `IconColor.InfoInverse` | `text-info-inverse` | On top of info/default |

## Basic Usage

```tsx
<Icon name={IconName.Home} />
```

## Size Variants

```tsx
<Icon name={IconName.Star} size={IconSize.Xs} />
<Icon name={IconName.Star} size={IconSize.Sm} />
<Icon name={IconName.Star} size={IconSize.Md} />
<Icon name={IconName.Star} size={IconSize.Lg} />
<Icon name={IconName.Star} size={IconSize.Xl} />
```

## Color Variants

```tsx
<Icon name={IconName.Info} color={IconColor.IconDefault} />
<Icon name={IconName.Info} color={IconColor.PrimaryDefault} />
<Icon name={IconName.Danger} color={IconColor.ErrorDefault} />
<Icon name={IconName.Check} color={IconColor.SuccessDefault} />
<Icon name={IconName.Warning} color={IconColor.WarningDefault} />
<Icon name={IconName.Info} color={IconColor.InfoDefault} />
```

## Common Icon Names

Navigation: `ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`, `Menu`, `Close`, `Expand`, `Collapse`

Actions: `Add`, `Edit`, `Trash`, `Copy`, `Download`, `Upload`, `Search`, `Filter`

Status: `Info`, `Warning`, `Danger`, `Check`, `Error`

Objects: `Home`, `User`, `Setting`, `Wallet`, `Lock`, `Key`, `Star`, `Heart`

## Gotchas

- The `name` prop is required. If omitted or the icon name is not found, the component logs a warning and renders `null`.
- Colors are applied via Tailwind CSS utility classes. The color values correspond to CSS custom properties from the design system theme, so they automatically adapt to light/dark mode.
- The component renders an inline SVG with `display: inline-block`. It inherits no text color — use the `color` prop or `className` to set color.
- All SVG props are forwarded to the root `<svg>` element, allowing custom `aria-label`, `role`, etc.

## Related Components

- **ButtonIcon**: Icon-only button that uses Icon internally
- **AvatarIcon**: Avatar component that displays an icon with severity-colored background
- **BadgeIcon**: Badge component using icons
- **Button**: Supports `startIconName` / `endIconName` props to render icons alongside text
