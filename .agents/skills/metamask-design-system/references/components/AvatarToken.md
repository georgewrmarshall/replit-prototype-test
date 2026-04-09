# AvatarToken

Token logo avatar component. Displays a token's image in a circular avatar, with automatic fallback to the first letter of the token name when no image is provided or when the image fails to load.

## Import

```tsx
import { AvatarToken, AvatarTokenSize } from "@metamask/design-system-react";
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | `''` | Token name. Used as alt text for the image and the first letter is used as fallback text. |
| `src` | `string` | — | URL of the token image. When provided, displays the image inside the avatar. |
| `size` | `AvatarTokenSize` | `AvatarTokenSize.Md` | Size of the avatar. |
| `fallbackText` | `string` | — | Custom fallback text displayed when no image is available. Overrides the default first-letter-of-name fallback. |
| `fallbackTextProps` | `Partial<TextProps>` | — | Props passed to the internal Text component when rendering fallback text. |
| `hasBorder` | `boolean` | `false` | Whether to render a border around the avatar. Internal use. |
| `imageProps` | `ComponentProps<'img'>` | — | Additional props passed to the underlying `<img>` element (e.g. custom `onError`). |
| `className` | `string` | — | Additional CSS class names. |
| `ref` | `Ref<HTMLDivElement>` | — | Forwarded ref to the root div element. |

## Sizes (AvatarTokenSize)

| Value | Constant | Pixel Size |
|-------|----------|------------|
| `'xs'` | `AvatarTokenSize.Xs` | 16px |
| `'sm'` | `AvatarTokenSize.Sm` | 24px |
| `'md'` | `AvatarTokenSize.Md` | 32px |
| `'lg'` | `AvatarTokenSize.Lg` | 40px |
| `'xl'` | `AvatarTokenSize.Xl` | 48px |

## Basic Usage

```tsx
<AvatarToken
  name="Ethereum"
  src="https://example.com/eth-logo.png"
/>
```

## Variants

### With Image

```tsx
<AvatarToken
  name="Bitcoin"
  src="https://example.com/btc-logo.png"
  size={AvatarTokenSize.Lg}
/>
```

### Fallback (No Image)

When `src` is omitted, the first letter of `name` is displayed as fallback:

```tsx
<AvatarToken name="Ethereum" />
```

### Custom Fallback Text

```tsx
<AvatarToken name="Ethereum" fallbackText="ETH" />
```

### Broken Image Fallback

When the image URL fails to load, the component automatically falls back to displaying the first letter of `name` (or `fallbackText` if provided):

```tsx
<AvatarToken
  name="Ethereum"
  src="https://invalid-url.example/broken.png"
/>
```

### All Sizes

```tsx
<AvatarToken name="ETH" src={ethLogoUrl} size={AvatarTokenSize.Xs} />
<AvatarToken name="ETH" src={ethLogoUrl} size={AvatarTokenSize.Sm} />
<AvatarToken name="ETH" src={ethLogoUrl} size={AvatarTokenSize.Md} />
<AvatarToken name="ETH" src={ethLogoUrl} size={AvatarTokenSize.Lg} />
<AvatarToken name="ETH" src={ethLogoUrl} size={AvatarTokenSize.Xl} />
```

### With Border

```tsx
<AvatarToken
  name="Ethereum"
  src="https://example.com/eth-logo.png"
  hasBorder
/>
```

## Related Components

- **AvatarBase**: The underlying base component. AvatarToken always renders as a circle shape.
- **AvatarNetwork**: Similar avatar for network logos (e.g., Ethereum mainnet, Polygon).
- **AvatarFavicon**: Avatar for displaying dapp favicons.
- **AvatarIcon**: Icon-based avatar with severity color backgrounds.
- **BadgeWrapper** + **BadgeNetwork**: Commonly used together with AvatarToken to overlay a network badge on a token avatar.

## Notes

- The shape is always `circle` — it cannot be changed via props.
- If both `src` and `fallbackText` are provided, the image is displayed. The fallback text only appears if the image fails to load.
- The `name` prop serves double duty: alt text for accessibility and source for the default fallback letter.
- Extends all standard HTML `div` attributes (via AvatarBase) and `img` attributes.
