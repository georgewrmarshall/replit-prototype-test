# AvatarIcon

Icon-based avatar with severity colors. Renders an `Icon` inside an `AvatarBase` (always circular) with a background color determined by the severity level.

## Import

```tsx
import {
  AvatarIcon,
  AvatarIconSize,
  AvatarIconSeverity,
  IconName,
} from "@metamask/design-system-react";
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `iconName` | `IconName` | **(required)** | Icon to display inside the avatar (from the `IconName` enum). |
| `size` | `AvatarIconSize` | `AvatarIconSize.Md` | Controls the avatar size. Values: `Xs` (16px), `Sm` (24px), `Md` (32px), `Lg` (40px), `Xl` (48px). |
| `severity` | `AvatarIconSeverity` | `AvatarIconSeverity.Neutral` | Controls the severity/color scheme. Values: `Neutral`, `Info`, `Success`, `Error`, `Warning`. |
| `iconProps` | `Omit<IconProps, 'name'>` | `undefined` | Additional props forwarded to the inner `Icon` component (excluding `name`). |
| `className` | `string` | `undefined` | Additional CSS class names merged onto the root element. |

Inherits all props from `AvatarBase` except `children` and `size` (which is overridden by `AvatarIconSize`).

## Severity Colors

Each severity maps to a background color and icon color:

| Severity | Background Class | Icon Color |
|----------|-----------------|------------|
| `Neutral` | `bg-muted` | `IconColor.IconAlternative` |
| `Info` | `bg-info-muted` | `IconColor.InfoDefault` |
| `Success` | `bg-success-muted` | `IconColor.SuccessDefault` |
| `Error` | `bg-error-muted` | `IconColor.ErrorDefault` |
| `Warning` | `bg-warning-muted` | `IconColor.WarningDefault` |

## Basic Usage

```tsx
<AvatarIcon iconName={IconName.Info} />
```

## Variant Examples

### Sizes

```tsx
<AvatarIcon iconName={IconName.Info} size={AvatarIconSize.Xs} />
<AvatarIcon iconName={IconName.Info} size={AvatarIconSize.Sm} />
<AvatarIcon iconName={IconName.Info} size={AvatarIconSize.Md} />
<AvatarIcon iconName={IconName.Info} size={AvatarIconSize.Lg} />
<AvatarIcon iconName={IconName.Info} size={AvatarIconSize.Xl} />
```

### Severities

```tsx
<AvatarIcon iconName={IconName.Info} severity={AvatarIconSeverity.Neutral} />
<AvatarIcon iconName={IconName.Info} severity={AvatarIconSeverity.Info} />
<AvatarIcon iconName={IconName.Check} severity={AvatarIconSeverity.Success} />
<AvatarIcon iconName={IconName.Danger} severity={AvatarIconSeverity.Error} />
<AvatarIcon iconName={IconName.Danger} severity={AvatarIconSeverity.Warning} />
```

### With Custom Icon Props

```tsx
<AvatarIcon
  iconName={IconName.Info}
  severity={AvatarIconSeverity.Info}
  iconProps={{ "aria-label": "Information" }}
/>
```

## Related Components

- **AvatarBase** — The underlying base component. AvatarIcon always uses `AvatarBaseShape.Circle`.
- **Icon** — The icon rendered inside. Icon size is automatically mapped from the avatar size.
- **AvatarAccount** — Avatar for Ethereum account addresses (blockies/jazzicon).
- **AvatarFavicon** — Avatar for displaying favicon images.
- **AvatarNetwork** — Avatar for network logos.
- **AvatarToken** — Avatar for token logos.

## Gotchas

- The `iconName` prop is **required**. The component renders nothing inside if `iconName` is falsy.
- The `size` prop uses `AvatarIconSize` (re-exported as `AvatarBaseSize` under the hood). Do not pass `AvatarBaseSize` directly.
- The shape is always `Circle` and cannot be changed.
- The icon size is automatically mapped from the avatar size (e.g., `Md` avatar → `Md` icon). Override via `iconProps` is possible but not recommended.
