# ButtonIcon

Icon-only button component for actions that can be represented by a single icon. Renders a `<button>` element with an `Icon` child.

## Import

```tsx
import {
  ButtonIcon,
  ButtonIconSize,
  ButtonIconVariant,
  IconName,
} from "@metamask/design-system-react";
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `iconName` | `IconName` | **(required)** | The icon to display inside the button |
| `ariaLabel` | `string` | **(required)** | Accessible label for the button |
| `variant` | `ButtonIconVariant` | `ButtonIconVariant.Default` | Visual style variant |
| `size` | `ButtonIconSize` | `ButtonIconSize.Md` | Button size |
| `isDisabled` | `boolean` | `false` | Whether the button is disabled |
| `iconProps` | `Partial<IconProps>` | — | Additional props passed to the inner `Icon` |
| `className` | `string` | — | Additional CSS classes |
| `style` | `React.CSSProperties` | — | Inline styles (use sparingly) |

All standard `<button>` HTML attributes are also accepted via spread.

## Variants

| Variant | Value | Description |
|---------|-------|-------------|
| Default | `ButtonIconVariant.Default` | Transparent background, hover/active states with `bg-hover`/`bg-pressed` |
| Filled | `ButtonIconVariant.Filled` | Muted background (`bg-muted`), rounded pill, hover/active states |
| Floating | `ButtonIconVariant.Floating` | Inverse colors — dark icon bg with light icon, rounded pill, no hover states |

## Sizes

| Size | Value | Dimensions | Icon Size |
|------|-------|------------|-----------|
| Sm | `ButtonIconSize.Sm` | 24×24px (`h-6 w-6`) | `IconSize.Md` (20px) |
| Md | `ButtonIconSize.Md` | 32×32px (`h-8 w-8`) | `IconSize.Lg` (24px) |
| Lg | `ButtonIconSize.Lg` | 40×40px (`h-10 w-10`) | `IconSize.Xl` (32px) |

## Basic Usage

```tsx
<ButtonIcon iconName={IconName.Close} ariaLabel="Close" />
```

## Variant Examples

```tsx
<ButtonIcon
  iconName={IconName.Close}
  ariaLabel="Close"
  variant={ButtonIconVariant.Default}
/>

<ButtonIcon
  iconName={IconName.Add}
  ariaLabel="Add"
  variant={ButtonIconVariant.Filled}
/>

<ButtonIcon
  iconName={IconName.Arrow2Up}
  ariaLabel="Scroll to top"
  variant={ButtonIconVariant.Floating}
/>
```

## Size Examples

```tsx
<ButtonIcon iconName={IconName.Close} ariaLabel="Close" size={ButtonIconSize.Sm} />
<ButtonIcon iconName={IconName.Close} ariaLabel="Close" size={ButtonIconSize.Md} />
<ButtonIcon iconName={IconName.Close} ariaLabel="Close" size={ButtonIconSize.Lg} />
```

## Disabled State

```tsx
<ButtonIcon iconName={IconName.Close} ariaLabel="Close" isDisabled />
```

When disabled, the button gets `cursor-not-allowed` and `opacity-50`.

## Passing Icon Props

```tsx
<ButtonIcon
  iconName={IconName.Close}
  ariaLabel="Close"
  iconProps={{ className: "text-error-default" }}
/>
```

The inner `Icon` always inherits the button's text color via `text-inherit`. Custom `iconProps.className` is merged with this default.

## Related Components

- **Button** — Full button with text label and optional icons
- **ButtonBase** — Base button primitive used by Button variants
- **ButtonHero** — Hero-style accent button
- **TextButton** — Inline text link/button
- **Icon** — The icon component rendered inside ButtonIcon

## Gotchas

- `ariaLabel` is required — screen readers need it since there is no visible text label.
- The `Floating` variant has no hover/active state changes (it stays inverse at all times).
- Icon size is automatically determined by the button size via an internal mapping — you do not need to set icon size manually.
- Uses `forwardRef` so you can attach a `ref` to the underlying `<button>` element.
