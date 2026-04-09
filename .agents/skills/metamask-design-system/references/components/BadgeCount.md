# BadgeCount

Numeric badge for displaying notification counts. Renders a rounded pill with white text on a red (error) background. When `count` exceeds `max`, displays `"max+"` (e.g. `"99+"`).

## Import

```tsx
import { BadgeCount, BadgeCountSize } from "@metamask/design-system-react";
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `count` | `number` | **(required)** | The count number to display. |
| `max` | `number` | `99` | Maximum count before showing `"max+"`. |
| `size` | `BadgeCountSize` | `BadgeCountSize.Md` | Size of the badge. |
| `textProps` | `Partial<TextProps>` | — | Additional props passed to the inner `Text` component. |
| `className` | `string` | `''` | Additional CSS classes merged via `twMerge`. |
| `style` | `React.CSSProperties` | — | Inline styles (use sparingly). |

The component also spreads any remaining `div` props onto the root element and forwards refs (`React.forwardRef`).

## Sizes

| Value | Constant | Height | Text Variant |
|-------|----------|--------|-------------|
| `"md"` | `BadgeCountSize.Md` | 14px (`h-4`) | `BodyXs` |
| `"lg"` | `BadgeCountSize.Lg` | 20px (`h-`) | `BodySm` |

## Basic Usage

```tsx
<BadgeCount count={5} />
```

## Variants

### Sizes

```tsx
<BadgeCount count={8} size={BadgeCountSize.Md} />
<BadgeCount count={8} size={BadgeCountSize.Lg} />
```

### Overflow (max)

When `count > max`, the badge displays `"max+"`:

```tsx
<BadgeCount count={150} />           {/* Renders "99+" */}
<BadgeCount count={25} max={10} />   {/* Renders "10+" */}
<BadgeCount count={99} />            {/* Renders "99" (at boundary, not over) */}
```

### With BadgeWrapper

Typically used with `BadgeWrapper` to position the badge relative to another element (e.g. an avatar):

```tsx
import { BadgeWrapper, BadgeCount, AvatarBase } from "@metamask/design-system-react";

<BadgeWrapper badge={<BadgeCount count={3} />}>
  <AvatarBase>AB</AvatarBase>
</BadgeWrapper>
```

## Styling Details

- Background: `bg-error-default` (red)
- Text color: `TextColor.ErrorInverse` (white)
- Font weight: `FontWeight.Medium`
- Layout: `inline-flex items-center justify-center self-start rounded-lg`
- Min-width ensures single-digit counts still render as a pill shape

## Related Components

- **BadgeWrapper** — Positions a badge relative to a child element
- **BadgeIcon** — Icon-based badge (instead of numeric)
- **BadgeNetwork** — Network logo badge
- **BadgeStatus** — Status indicator badge (active/inactive/etc.)
