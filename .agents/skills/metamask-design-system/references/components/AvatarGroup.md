# AvatarGroup

Groups multiple avatars into an overlapping horizontal stack with an automatic overflow counter when the number of avatars exceeds a configurable maximum.

## Import

```tsx
import {
  AvatarGroup,
  AvatarGroupSize,
  AvatarGroupVariant,
} from "@metamask/design-system-react";
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `AvatarGroupVariant` | **required** | The type of avatar to render. Determines which avatar component is used and the overflow badge shape (Network → square, others → circle). |
| `avatarPropsArr` | `AvatarAccountProps[] \| AvatarTokenProps[] \| AvatarFaviconProps[] \| AvatarNetworkProps[]` | **required** | Array of props passed to each avatar. The array type must match the chosen `variant`. |
| `size` | `AvatarGroupSize` | `AvatarGroupSize.Md` | Size of each avatar: `Xs` (16px), `Sm` (24px), `Md` (32px), `Lg` (40px), `Xl` (48px). Overrides individual avatar sizes. |
| `max` | `number` | `4` | Maximum number of avatars visible before the overflow counter is displayed. |
| `isReverse` | `boolean` | `false` | Reverses the horizontal direction of the avatar stack. |
| `overflowTextProps` | `AvatarBaseProps` | — | Additional props passed to the overflow counter's `AvatarBase` element. |
| `className` | `string` | — | Additional CSS classes merged via `twMerge`. |
| `style` | `React.CSSProperties` | — | Inline styles applied to the outer container. |

`AvatarGroupSize` is an alias for `AvatarBaseSize`. All five sizes are available.

### AvatarGroupVariant values

| Value | Avatar component | Overflow shape |
|-------|-----------------|----------------|
| `AvatarGroupVariant.Account` | `AvatarAccount` | Circle |
| `AvatarGroupVariant.Favicon` | `AvatarFavicon` | Circle |
| `AvatarGroupVariant.Network` | `AvatarNetwork` | Square |
| `AvatarGroupVariant.Token` | `AvatarToken` | Circle |

## Basic Usage

```tsx
import {
  AvatarGroup,
  AvatarGroupVariant,
} from "@metamask/design-system-react";

<AvatarGroup
  variant={AvatarGroupVariant.Account}
  avatarPropsArr={[
    { address: "0x1234567890abcdef1234567890abcdef12345678" },
    { address: "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd" },
    { address: "0x9876543210fedcba9876543210fedcba98765432" },
  ]}
/>
```

## Variant Examples

### Account variant

```tsx
<AvatarGroup
  variant={AvatarGroupVariant.Account}
  avatarPropsArr={[
    { address: "0x1234567890abcdef1234567890abcdef12345678" },
    { address: "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd" },
    { address: "0x9876543210fedcba9876543210fedcba98765432" },
    { address: "0x1111222233334444555566667777888899990000" },
    { address: "0xaabbccddeeff00112233445566778899aabbccdd" },
  ]}
  max={3}
/>
```

### Token variant

```tsx
<AvatarGroup
  variant={AvatarGroupVariant.Token}
  avatarPropsArr={[
    { name: "Ethereum", src: "https://example.com/eth.png" },
    { name: "Bitcoin", src: "https://example.com/btc.png" },
    { name: "USD Coin" },
    { name: "Dai" },
  ]}
/>
```

### Network variant (square overflow badge)

```tsx
<AvatarGroup
  variant={AvatarGroupVariant.Network}
  avatarPropsArr={[
    { name: "Ethereum" },
    { name: "Polygon" },
    { name: "Arbitrum" },
    { name: "Optimism" },
    { name: "Avalanche" },
  ]}
  max={3}
/>
```

### Favicon variant

```tsx
<AvatarGroup
  variant={AvatarGroupVariant.Favicon}
  avatarPropsArr={[
    { name: "MetaMask", src: "https://metamask.io/favicon.ico" },
    { name: "Uniswap" },
    { name: "OpenSea" },
  ]}
/>
```

## Size Examples

```tsx
<AvatarGroup
  variant={AvatarGroupVariant.Account}
  avatarPropsArr={addresses}
  size={AvatarGroupSize.Xs}
/>
<AvatarGroup
  variant={AvatarGroupVariant.Account}
  avatarPropsArr={addresses}
  size={AvatarGroupSize.Sm}
/>
<AvatarGroup
  variant={AvatarGroupVariant.Account}
  avatarPropsArr={addresses}
  size={AvatarGroupSize.Md}
/>
<AvatarGroup
  variant={AvatarGroupVariant.Account}
  avatarPropsArr={addresses}
  size={AvatarGroupSize.Lg}
/>
<AvatarGroup
  variant={AvatarGroupVariant.Account}
  avatarPropsArr={addresses}
  size={AvatarGroupSize.Xl}
/>
```

## Reversed Direction

```tsx
<AvatarGroup
  variant={AvatarGroupVariant.Account}
  avatarPropsArr={addresses}
  isReverse
/>
```

## Related Components

- **AvatarBase** — The base primitive used internally for the overflow counter badge.
- **AvatarAccount** — Rendered when `variant` is `Account`.
- **AvatarFavicon** — Rendered when `variant` is `Favicon`.
- **AvatarNetwork** — Rendered when `variant` is `Network`.
- **AvatarToken** — Rendered when `variant` is `Token`.

## Gotchas

- The `size` prop on AvatarGroup **overrides** any `size` set on individual items in `avatarPropsArr`.
- The `avatarPropsArr` type must match the `variant` — e.g., `AvatarAccountProps[]` for `AvatarGroupVariant.Account`. TypeScript enforces this via a discriminated union.
- The Network variant renders the overflow counter badge with a **square** shape; all other variants use a **circle**.
- Each avatar automatically receives `hasBorder: true` for visual separation when overlapping.
- The overflow counter displays `+N` where N is `avatarPropsArr.length - max`.
