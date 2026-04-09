# AvatarAccount

Account/address avatar that generates unique visual art from an Ethereum address. Supports three visual variants: Jazzicon (default), Blockies, and Maskicon. Always renders with a square shape.

## Import

```tsx
import {
  AvatarAccount,
  AvatarAccountVariant,
  AvatarAccountSize,
} from "@metamask/design-system-react";
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `address` | `string` | **required** | Ethereum address used as a unique identifier to generate the avatar art |
| `variant` | `AvatarAccountVariant` | `AvatarAccountVariant.Jazzicon` | Visual variant: `Jazzicon`, `Blockies`, or `Maskicon` |
| `size` | `AvatarAccountSize` | `AvatarAccountSize.Md` | Size of the avatar: `Xs` (16px), `Sm` (24px), `Md` (32px), `Lg` (40px), `Xl` (48px) |
| `blockiesProps` | `Partial<ComponentProps<typeof Blockies>>` | — | Optional props passed to the internal Blockies component |
| `jazziconProps` | `Partial<ComponentProps<typeof Jazzicon>>` | — | Optional props passed to the internal Jazzicon component |
| `maskiconProps` | `Partial<ComponentProps<typeof Maskicon>>` | — | Optional props passed to the internal Maskicon component |
| `className` | `string` | — | Additional CSS class names |
| `data-testid` | `string` | — | Test ID for querying in tests |

Also accepts all standard `<img>` HTML attributes (except `children` and `size`) and `AvatarBaseProps` (except `children` and `size`).

## Basic Usage

```tsx
<AvatarAccount address="0x5CfE73b6021E818B776b421B1c4Db2474086a7e1" />
```

## Variants

### Jazzicon (default)

```tsx
<AvatarAccount
  address="0x5CfE73b6021E818B776b421B1c4Db2474086a7e1"
  variant={AvatarAccountVariant.Jazzicon}
/>
```

### Blockies

```tsx
<AvatarAccount
  address="0x5CfE73b6021E818B776b421B1c4Db2474086a7e1"
  variant={AvatarAccountVariant.Blockies}
/>
```

### Maskicon

```tsx
<AvatarAccount
  address="0x5CfE73b6021E818B776b421B1c4Db2474086a7e1"
  variant={AvatarAccountVariant.Maskicon}
/>
```

## Sizes

```tsx
<AvatarAccount address="0x..." size={AvatarAccountSize.Xs} /> {/* 16px */}
<AvatarAccount address="0x..." size={AvatarAccountSize.Sm} /> {/* 24px */}
<AvatarAccount address="0x..." size={AvatarAccountSize.Md} /> {/* 32px (default) */}
<AvatarAccount address="0x..." size={AvatarAccountSize.Lg} /> {/* 40px */}
<AvatarAccount address="0x..." size={AvatarAccountSize.Xl} /> {/* 48px */}
```

## Related Components

- **AvatarBase** — The base avatar component that AvatarAccount wraps internally. AvatarAccount always sets `shape` to `AvatarBaseShape.Square`.
- **AvatarIcon** — Icon-based avatar with severity colors.
- **AvatarNetwork** — Network logo avatar.
- **AvatarToken** — Token logo avatar.
- **AvatarFavicon** — Favicon/image avatar for dapps.
- **AvatarGroup** — Groups multiple avatars with overflow count.
- **BadgeWrapper** — Can wrap AvatarAccount to position a badge (e.g., BadgeNetwork) relative to it.

## Gotchas

- The `address` prop is required. The component will not render meaningful art without it.
- The shape is always square (`AvatarBaseShape.Square`) and cannot be changed — it is hardcoded internally.
- `AvatarAccountSize` is re-exported from `AvatarBaseSize` in `@metamask/design-system-shared`. The values are `"xs"`, `"sm"`, `"md"`, `"lg"`, `"xl"`.
- Different addresses produce different avatar art, providing a visual identifier for each account.
