# BadgeNetwork

Network badge component that displays a small network logo, typically overlaid on avatars using `BadgeWrapper`. Internally renders an `AvatarNetwork` fixed at `Xs` size (16px) with a border.

## Import

```tsx
import { BadgeNetwork } from "@metamask/design-system-react";
import type { BadgeNetworkProps } from "@metamask/design-system-react";
```

## Props

| Name           | Type                          | Default     | Description                                                                 |
| -------------- | ----------------------------- | ----------- | --------------------------------------------------------------------------- |
| `name`         | `string`                      | `undefined` | Name of the network. Used as alt text for the image; first letter used as fallback. |
| `src`          | `string`                      | `undefined` | URL for the network logo image.                                             |
| `fallbackText` | `string`                      | `undefined` | Text displayed when the image is missing or fails to load. Overrides name-based fallback. |
| `className`    | `string`                      | `undefined` | Additional CSS classes merged via twMerge.                                  |
| `data-testid`  | `string`                      | `undefined` | Test ID passed to the root element.                                         |
| `ref`          | `React.Ref<HTMLDivElement>`   | —           | Forwarded ref to the root div.                                              |

Inherits all standard HTML div attributes (except `size` and `shape`, which are fixed internally).

## Behavior

- Always renders at `AvatarNetworkSize.Xs` (16px) with `hasBorder: true` — size and shape cannot be overridden.
- When `src` is provided, displays the network logo image.
- When image fails to load, falls back to `fallbackText` or the first letter of `name`.
- When no `src` is provided, immediately shows the fallback text.
- Shape is always square (inherited from `AvatarNetwork`).

## Basic Usage

```tsx
<BadgeNetwork name="Ethereum" src="https://example.com/ethereum.svg" />
```

## Fallback (no image)

```tsx
<BadgeNetwork name="Polygon" />
```

Renders a square badge showing "P" (first letter of name).

## Custom Fallback Text

```tsx
<BadgeNetwork name="Ethereum" fallbackText="ETH" />
```

## With BadgeWrapper

The most common usage is overlaying `BadgeNetwork` on another avatar via `BadgeWrapper`:

```tsx
import {
  BadgeNetwork,
  BadgeWrapper,
  BadgeWrapperPosition,
  BadgeWrapperPositionAnchorShape,
  AvatarAccount,
} from "@metamask/design-system-react";

<BadgeWrapper
  badge={<BadgeNetwork name="Ethereum" src="/ethereum.svg" />}
  position={BadgeWrapperPosition.BottomRight}
  positionAnchorShape={BadgeWrapperPositionAnchorShape.Circular}
>
  <AvatarAccount address="0x1234..." />
</BadgeWrapper>
```

## Related Components

- **AvatarNetwork** — The underlying component that `BadgeNetwork` wraps (full-size network avatar).
- **BadgeWrapper** — Positions `BadgeNetwork` relative to another element.
- **BadgeIcon** — Icon-based badge (similar pattern, different content).
- **BadgeStatus** — Status indicator badge.
- **BadgeCount** — Numeric count badge.
