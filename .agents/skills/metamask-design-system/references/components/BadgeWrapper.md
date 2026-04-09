# BadgeWrapper

Wraps a child element and positions a badge (any `ReactNode`) relative to it. Uses measurement-based positioning that accounts for anchor shape (circular vs rectangular) and supports preset positions with optional offsets or fully custom positioning.

## Import

```tsx
import {
  BadgeWrapper,
  BadgeWrapperPosition,
  BadgeWrapperPositionAnchorShape,
} from "@metamask/design-system-react";
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | **(required)** | The element the badge attaches to. |
| `badge` | `React.ReactNode` | **(required)** | The badge element to render in the positioned slot. |
| `position` | `BadgeWrapperPosition` | `BadgeWrapperPosition.BottomRight` | Preset position of the badge. |
| `positionAnchorShape` | `BadgeWrapperPositionAnchorShape` | `BadgeWrapperPositionAnchorShape.Circular` | Shape of the anchor element; affects offset calculation. |
| `positionXOffset` | `number` | `0` | Horizontal pixel offset from the preset position. |
| `positionYOffset` | `number` | `0` | Vertical pixel offset from the preset position. |
| `customPosition` | `BadgeWrapperCustomPosition` | — | Fully custom position object `{ top, right, bottom, left }`. Overrides preset position when provided. |
| `childrenContainerProps` | `ComponentProps<'div'>` | — | Additional props for the children wrapper `div`. |
| `badgeContainerProps` | `ComponentProps<'div'>` | — | Additional props for the badge wrapper `div`. |
| `className` | `string` | `''` | Additional CSS classes merged via `twMerge`. |
| `style` | `React.CSSProperties` | — | Inline styles on the root element. |

The component also spreads any remaining `div` props onto the root element and forwards refs (`React.forwardRef`).

## Position Values

| Value | Constant | Description |
|-------|----------|-------------|
| `"top-right"` | `BadgeWrapperPosition.TopRight` | Badge at top-right corner |
| `"bottom-right"` | `BadgeWrapperPosition.BottomRight` | Badge at bottom-right corner (default) |
| `"top-left"` | `BadgeWrapperPosition.TopLeft` | Badge at top-left corner |
| `"bottom-left"` | `BadgeWrapperPosition.BottomLeft` | Badge at bottom-left corner |

## Anchor Shapes

| Value | Constant | Description |
|-------|----------|-------------|
| `"circular"` | `BadgeWrapperPositionAnchorShape.Circular` | Applies ~14.64% inset offset for circular elements (default) |
| `"rectangular"` | `BadgeWrapperPositionAnchorShape.Rectangular` | No inset offset; badge sits at the corner edge |

## Basic Usage

```tsx
<BadgeWrapper badge={<BadgeCount count={3} />}>
  <AvatarBase size={AvatarBaseSize.Lg}>AB</AvatarBase>
</BadgeWrapper>
```

## Variants

### Positions

```tsx
<BadgeWrapper
  position={BadgeWrapperPosition.TopRight}
  badge={<BadgeCount count={1} />}
>
  <AvatarBase size={AvatarBaseSize.Lg}>AB</AvatarBase>
</BadgeWrapper>

<BadgeWrapper
  position={BadgeWrapperPosition.BottomLeft}
  badge={<BadgeStatus status={BadgeStatusStatus.Active} />}
>
  <AvatarBase size={AvatarBaseSize.Lg}>AB</AvatarBase>
</BadgeWrapper>
```

### Anchor Shapes

Use `Rectangular` when the child element has square corners:

```tsx
<BadgeWrapper
  positionAnchorShape={BadgeWrapperPositionAnchorShape.Rectangular}
  position={BadgeWrapperPosition.TopRight}
  badge={<BadgeCount count={5} />}
>
  <AvatarBase size={AvatarBaseSize.Xl} shape={AvatarBaseShape.Square}>
    AB
  </AvatarBase>
</BadgeWrapper>
```

### With Offset

Fine-tune badge placement with pixel offsets:

```tsx
<BadgeWrapper
  position={BadgeWrapperPosition.TopRight}
  positionXOffset={4}
  positionYOffset={4}
  badge={<BadgeCount count={1} />}
>
  <AvatarBase size={AvatarBaseSize.Lg}>AB</AvatarBase>
</BadgeWrapper>
```

### Custom Position

Bypass preset positions entirely:

```tsx
<BadgeWrapper
  customPosition={{ top: 0, right: 0 }}
  badge={<BadgeCount count={7} />}
>
  <AvatarBase size={AvatarBaseSize.Lg}>AB</AvatarBase>
</BadgeWrapper>
```

## Styling Details

- Root container: `relative inline-flex self-start`
- Children container: `inline-flex`
- Badge container: `absolute` with computed `style` for position
- Circular anchor shape applies a ~14.64% inset so the badge hugs the circular edge rather than floating at the bounding-box corner
- Uses `useLayoutEffect` to measure anchor and badge dimensions on mount for accurate centering

## Gotchas

- The badge position is computed after first render using `getBoundingClientRect`. If the child or badge dimensions change dynamically, the position will not update automatically.
- When `customPosition` is provided, it completely overrides the `position`, `positionAnchorShape`, `positionXOffset`, and `positionYOffset` props.
- The component renders as a `div` with `position: relative`; the badge is placed with `position: absolute`. Ensure the parent layout accommodates `inline-flex` sizing.

## Related Components

- **BadgeCount** — Numeric count badge (common badge content)
- **BadgeIcon** — Icon-based badge
- **BadgeNetwork** — Network logo badge
- **BadgeStatus** — Status indicator badge (Active, Inactive, etc.)
- **AvatarBase** — Common child element for BadgeWrapper
