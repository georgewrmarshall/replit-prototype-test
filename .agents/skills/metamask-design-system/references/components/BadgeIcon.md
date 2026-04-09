# BadgeIcon

A small circular icon badge component. Renders a 16×16px circle with `bg-icon-default` background containing an icon. The default icon size is `IconSize.Xs` (12px), but this can be overridden via `iconProps.size`. Commonly used with `BadgeWrapper` to overlay status or action indicators on avatars and other elements.

## Import

```tsx
import { BadgeIcon, IconName, IconColor, IconSize } from "@metamask/design-system-react";
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `iconName` | `IconName` | **(required)** | The icon to display inside the badge |
| `iconProps` | `Omit<IconProps, 'name'>` | `undefined` | Additional props forwarded to the inner `Icon` (e.g. `color`, `size`, `className`) |
| `className` | `string` | `''` | Additional CSS classes merged via `twMerge`. Can override the default `bg-icon-default` background |
| `style` | `React.CSSProperties` | `undefined` | Inline styles applied to the outer `div` |
| `ref` | `React.Ref<HTMLDivElement>` | – | Forwarded ref to the root `div` element |
| `...props` | `ComponentProps<'div'>` | – | All standard HTML div attributes are spread onto the root element |

## Default Styling

- Outer container: `inline-flex size-4 items-center justify-center rounded-full bg-icon-default`
- Inner icon: `IconSize.Xs` (12px) by default, color `text-background-default` (white on dark backgrounds)
- If `iconProps.color` is provided, the default `text-background-default` is not applied
- If `iconProps.size` is provided, it overrides the default `IconSize.Xs`

## Basic Usage

```tsx
<BadgeIcon iconName={IconName.Check} />
```

## Variants

### Different Icons

```tsx
<BadgeIcon iconName={IconName.Check} />
<BadgeIcon iconName={IconName.Add} />
<BadgeIcon iconName={IconName.Warning} />
<BadgeIcon iconName={IconName.Info} />
<BadgeIcon iconName={IconName.Close} />
<BadgeIcon iconName={IconName.Star} />
```

### Icon Sizes

The inner icon defaults to `IconSize.Xs` (12px) but can be overridden via `iconProps.size`. Note that the outer badge container remains 16×16px regardless of icon size.

```tsx
<BadgeIcon iconName={IconName.Check} iconProps={{ size: IconSize.Xs }} />
<BadgeIcon iconName={IconName.Check} iconProps={{ size: IconSize.Sm }} />
<BadgeIcon iconName={IconName.Check} iconProps={{ size: IconSize.Md }} />
<BadgeIcon iconName={IconName.Check} iconProps={{ size: IconSize.Lg }} />
<BadgeIcon iconName={IconName.Check} iconProps={{ size: IconSize.Xl }} />
```

### Custom Icon Color

Override the icon color using `iconProps.color`. When a color is provided, the default `text-background-default` is replaced.

```tsx
<BadgeIcon iconName={IconName.Check} iconProps={{ color: IconColor.SuccessDefault }} />
<BadgeIcon iconName={IconName.Warning} iconProps={{ color: IconColor.WarningDefault }} />
<BadgeIcon iconName={IconName.Info} iconProps={{ color: IconColor.InfoDefault }} />
<BadgeIcon iconName={IconName.Close} iconProps={{ color: IconColor.ErrorDefault }} />
```

### Custom Background

Override the default `bg-icon-default` background using `className` (merged via `twMerge`).

```tsx
<BadgeIcon iconName={IconName.Check} className="bg-success-default" />
<BadgeIcon iconName={IconName.Warning} className="bg-warning-default" />
```

### With BadgeWrapper

Typically used inside `BadgeWrapper` to overlay a badge on an avatar:

```tsx
import { BadgeWrapper, AvatarBase, BadgeIcon, IconName } from "@metamask/design-system-react";

<BadgeWrapper badge={<BadgeIcon iconName={IconName.Check} />}>
  <AvatarBase>AB</AvatarBase>
</BadgeWrapper>
```

## Related Components

- **BadgeWrapper** – Positions a badge relative to another element
- **BadgeCount** – Numeric badge for notification counts
- **BadgeNetwork** – Network logo badge
- **BadgeStatus** – Status indicator badge (active, inactive, etc.)
- **Icon** – The underlying icon component used internally

## Gotchas

- The badge container is always 16×16px (`size-4`). There is no size prop on BadgeIcon itself — the container size is fixed.
- The inner icon defaults to `IconSize.Xs` (12px), but `iconProps.size` can override this. Larger icon sizes will overflow the 16px container.
- The default icon color is `text-background-default` (typically white). Passing `iconProps.color` replaces this — it does not merge.
- The `className` prop is merged with `twMerge`, so Tailwind utility conflicts are resolved correctly (e.g. `bg-success-default` will override `bg-icon-default`).
