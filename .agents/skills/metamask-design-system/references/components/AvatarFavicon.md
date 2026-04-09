# AvatarFavicon

Favicon/image avatar for displaying dapp logos. Renders an image inside a circular `AvatarBase`, with automatic fallback to the first letter of the dapp name (or custom fallback text) when the image fails to load or is not provided.

## Import

```tsx
import { AvatarFavicon, AvatarFaviconSize } from "@metamask/design-system-react";
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `src` | `string` | — | URL for the dapp favicon/logo image. When provided, displays the image. |
| `name` | `string` | `''` | Name of the dapp. Used as `alt` text for the image; first letter is used as fallback if no `fallbackText` is provided. |
| `size` | `AvatarFaviconSize` | `AvatarFaviconSize.Md` | Size of the avatar. One of `Xs` (16px), `Sm` (24px), `Md` (32px), `Lg` (40px), `Xl` (48px). |
| `fallbackText` | `string` | — | Custom fallback text displayed when no image is available. Takes precedence over the `name` initial. |
| `fallbackTextProps` | `Partial<TextProps>` | — | Props passed to the inner `Text` component when rendering fallback text. |
| `hasBorder` | `boolean` | `false` | Whether to show a border around the avatar. |
| `imageProps` | `ComponentProps<'img'> & { 'data-testid'?: string }` | — | Additional props passed to the underlying `<img>` element. |
| `className` | `string` | — | Additional CSS class names. |

Also accepts all standard `div` HTML attributes (spread onto the root `AvatarBase`) and all `img` HTML attributes (except `children` and `size`).

## Basic Usage

```tsx
<AvatarFavicon
  src="https://example.com/favicon.png"
  name="Uniswap"
/>
```

## Sizes

```tsx
<AvatarFavicon src={url} name="Dapp" size={AvatarFaviconSize.Xs} />
<AvatarFavicon src={url} name="Dapp" size={AvatarFaviconSize.Sm} />
<AvatarFavicon src={url} name="Dapp" size={AvatarFaviconSize.Md} />
<AvatarFavicon src={url} name="Dapp" size={AvatarFaviconSize.Lg} />
<AvatarFavicon src={url} name="Dapp" size={AvatarFaviconSize.Xl} />
```

## Fallback (no image)

When `src` is omitted or the image fails to load, the component displays fallback text. By default it uses the first character of `name`. You can override this with `fallbackText`.

```tsx
<AvatarFavicon name="Aave" />
{/* Renders "A" as fallback */}

<AvatarFavicon fallbackText="MM" />
{/* Renders "MM" as fallback */}
```

## With Border

```tsx
<AvatarFavicon
  src="https://example.com/favicon.png"
  name="MetaMask"
  hasBorder
/>
```

## Image Error Handling

When `src` is provided but fails to load, the component automatically falls back to `fallbackText` or the first letter of `name`. You can also listen for errors via `imageProps.onError`.

```tsx
<AvatarFavicon
  src="https://broken-url.example.com/logo.png"
  name="BrokenDapp"
  imageProps={{ onError: (e) => console.log("Image failed", e) }}
/>
```

## Related Components

- **AvatarBase** — The underlying base avatar. `AvatarFavicon` always renders as a circle shape.
- **AvatarNetwork** — Similar avatar for network logos (uses square shape by default).
- **AvatarToken** — Similar avatar for token logos.
- **AvatarIcon** — Avatar that renders an icon instead of an image.
- **BadgeWrapper** — Can wrap `AvatarFavicon` to overlay a badge (e.g., network badge).

## Gotchas

- The shape is always `circle` — it cannot be changed. Use `AvatarBase` directly if you need a square favicon avatar.
- `AvatarFaviconSize` is an alias for `AvatarBaseSize`. Both can be used interchangeably.
- The `children` prop is not supported. Content is controlled entirely via `src`, `name`, and `fallbackText`.
- The default alt text is `"Dapp logo"` when `name` is not provided.
