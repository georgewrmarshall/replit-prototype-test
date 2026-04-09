# BadgeStatus

A small circular status indicator badge. Shows connection or attention state using color-coded dots. Commonly used with `BadgeWrapper` to overlay status on avatars.

## Import

```tsx
import {
  BadgeStatus,
  BadgeStatusStatus,
  BadgeStatusSize,
} from "@metamask/design-system-react";
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `status` | `BadgeStatusStatus` | **required** | The status to display. Controls the badge color. |
| `size` | `BadgeStatusSize` | `BadgeStatusSize.Md` | Size of the badge dot. |
| `hasBorder` | `boolean` | `true` | Whether to show a 2px border around the badge (uses `border-background-default`). |
| `className` | `string` | — | Additional CSS classes merged via `twMerge`. |
| `style` | `React.CSSProperties` | — | Inline styles for dynamic styling. |

Also accepts all standard `<div>` HTML attributes via `ComponentProps<'div'>`.

## BadgeStatusStatus Values

| Value | Constant | Color | Use Case |
|-------|----------|-------|----------|
| `"active"` | `BadgeStatusStatus.Active` | Green filled (`bg-success-default`) | Connected / online |
| `"inactive"` | `BadgeStatusStatus.Inactive` | Green border, default fill (`bg-default border-success-default`) | Connected but idle |
| `"disconnected"` | `BadgeStatusStatus.Disconnected` | Muted gray (`bg-icon-muted`) | Disconnected / offline |
| `"new"` | `BadgeStatusStatus.New` | Blue (`bg-primary-default`) | New item indicator |
| `"attention"` | `BadgeStatusStatus.Attention` | Red (`bg-error-default`) | Requires attention / error |

## BadgeStatusSize Values

| Value | Constant | Dimensions |
|-------|----------|------------|
| `"md"` | `BadgeStatusSize.Md` | 8×8px (`h-2 w-2`) |
| `"lg"` | `BadgeStatusSize.Lg` | 10×10px (`h-2.5 w-2.5`) |

## Basic Usage

```tsx
<BadgeStatus status={BadgeStatusStatus.Active} />
```

## Variant Examples

### All Statuses

```tsx
<BadgeStatus status={BadgeStatusStatus.Active} />
<BadgeStatus status={BadgeStatusStatus.Inactive} />
<BadgeStatus status={BadgeStatusStatus.Disconnected} />
<BadgeStatus status={BadgeStatusStatus.New} />
<BadgeStatus status={BadgeStatusStatus.Attention} />
```

### Sizes

```tsx
<BadgeStatus status={BadgeStatusStatus.Active} size={BadgeStatusSize.Md} />
<BadgeStatus status={BadgeStatusStatus.Active} size={BadgeStatusSize.Lg} />
```

### Without Border

```tsx
<BadgeStatus status={BadgeStatusStatus.Active} hasBorder={false} />
```

### With BadgeWrapper (Common Pattern)

```tsx
import { BadgeWrapper, AvatarBase, BadgeStatus, BadgeStatusStatus } from "@metamask/design-system-react";

<BadgeWrapper badge={<BadgeStatus status={BadgeStatusStatus.Active} />}>
  <AvatarBase>AB</AvatarBase>
</BadgeWrapper>
```

## Related Components

- **BadgeWrapper** — Positions BadgeStatus (or other badges) relative to another component like an avatar.
- **BadgeIcon** — Icon-based badge for non-status indicators.
- **BadgeNetwork** — Network-specific badge for chain/network identification.
- **BadgeCount** — Numeric badge for notification counts.

## Gotchas

- `status` is required — the component will not render correctly without it.
- The `Inactive` status uses a hollow circle (default background with green border), while `Active` is a solid green circle. Both represent "connected" states with different activity levels.
- The outer border (`hasBorder`) uses `border-background-default`, which matches the parent background. This creates a visual gap between the badge and whatever it overlays — disable it with `hasBorder={false}` if the badge is standalone.
- Only two sizes are available: Md (8px) and Lg (10px). There is no Sm or Xl size.
