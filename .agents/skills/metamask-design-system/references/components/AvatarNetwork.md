# AvatarNetwork

Network logo avatar component. Displays a network's logo image with a square shape, falling back to the first letter of the network name when no image is provided or when the image fails to load.

## Import

```tsx
import { AvatarNetwork, AvatarNetworkSize } from "@metamask/design-system-react";
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | `''` | Network name. Used as alt text for the image, and the first letter is used as fallback text when no `fallbackText` is provided. |
| `src` | `string` | — | URL of the network logo image. |
| `size` | `AvatarNetworkSize` | `AvatarNetworkSize.Md` | Controls the size of the avatar. |
| `fallbackText` | `string` | First letter of `name` | Text to display when no image is provided or the image fails to load. |
| `fallbackTextProps` | `Partial<TextProps>` | — | Props passed to the internal Text component when rendering fallback text. |
| `hasBorder` | `boolean` | `false` | Whether to include a border around the avatar. |
| `imageProps` | `ComponentProps<'img'>` | — | Additional props passed to the underlying `<img>` element. Supports `data-testid`. |
| `className` | `string` | — | Additional CSS class names. |
| `asChild` | `boolean` | `false` | When true, merges props onto the immediate child instead of rendering a div. |

## Sizes

`AvatarNetworkSize` values (re-exported from `AvatarBaseSize`):

| Size | Value | Pixels |
|------|-------|--------|
| `Xs` | `"xs"` | 16px |
| `Sm` | `"sm"` | 24px |
| `Md` | `"md"` | 32px |
| `Lg` | `"lg"` | 40px |
| `Xl` | `"xl"` | 48px |

## Basic Usage

```tsx
<AvatarNetwork
  name="Ethereum"
  src="https://token.api.cx/images/1/0x0000000000000000000000000000000000000000.png"
/>
```

## Variants

### All Sizes

```tsx
<AvatarNetwork name="Ethereum" src="..." size={AvatarNetworkSize.Xs} />
<AvatarNetwork name="Ethereum" src="..." size={AvatarNetworkSize.Sm} />
<AvatarNetwork name="Ethereum" src="..." size={AvatarNetworkSize.Md} />
<AvatarNetwork name="Ethereum" src="..." size={AvatarNetworkSize.Lg} />
<AvatarNetwork name="Ethereum" src="..." size={AvatarNetworkSize.Xl} />
```

### Fallback (No Image)

When `src` is not provided, displays the first letter of `name` or the explicit `fallbackText`:

```tsx
<AvatarNetwork name="Polygon" />
<AvatarNetwork name="Polygon" fallbackText="PG" />
```

### Image Error Fallback

When the image fails to load, the component automatically falls back to the text:

```tsx
<AvatarNetwork name="Optimism" src="https://broken-url.example/logo.png" />
```

### With Border

```tsx
<AvatarNetwork
  name="Ethereum"
  src="https://token.api.cx/images/1/0x0000000000000000000000000000000000000000.png"
  hasBorder
/>
```

## Related Components

- **AvatarBase** — The underlying primitive that AvatarNetwork extends. AvatarNetwork always renders with `shape="square"`.
- **AvatarToken** — Similar component for token logos.
- **AvatarFavicon** — Similar component for website favicons.
- **BadgeNetwork** — Network badge that can be overlaid on other avatars using BadgeWrapper.

## Notes

- AvatarNetwork always uses a **square** shape (`AvatarBaseShape.Square`), unlike AvatarBase which defaults to circle.
- The `AvatarNetworkSize` enum is a re-export of `AvatarBaseSize`.
- When both `src` and `fallbackText` are provided, the image is displayed. The fallback only shows if the image fails to load or `src` is not provided.
- The `imageProps.onError` handler is preserved; the component calls it after setting the fallback text internally.
