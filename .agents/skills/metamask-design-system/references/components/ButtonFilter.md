# ButtonFilter

Filter/chip button for toggling filter states. Extends `ButtonBase` with an `isActive` prop that switches between muted background (inactive) and inverted icon colors (active). Commonly used for filter groups, tag selection, and toggle chips.

## Import

```tsx
import { ButtonFilter, ButtonBaseSize } from "@metamask/design-system-react";
```

## Props

ButtonFilter inherits all props from [ButtonBase](./ButtonBase.md) and adds the following:

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `isActive` | `boolean` | `false` | Whether the filter button is in an active/selected state. When `true`, renders with `bg-icon-default text-icon-inverse`; when `false`, renders with `bg-background-muted text-default`. |
| `children` | `ReactNode` | — | **Required.** Content rendered inside the button. |
| `size` | `ButtonBaseSize` | `ButtonBaseSize.Lg` | Size of the button: `Sm` (32px), `Md` (40px), `Lg` (48px). |
| `isDisabled` | `boolean` | `false` | Disables the button. |
| `isLoading` | `boolean` | `false` | Shows a loading spinner. |
| `loadingText` | `string` | — | Text to display during loading state. |
| `isFullWidth` | `boolean` | `false` | Makes the button span the full width of its container. |
| `startIconName` | `IconName` | — | Icon displayed before the button text. |
| `endIconName` | `IconName` | — | Icon displayed after the button text. |
| `startAccessory` | `ReactNode` | — | Custom element at the start of the button. |
| `endAccessory` | `ReactNode` | — | Custom element at the end of the button. |
| `className` | `string` | — | Additional CSS classes merged via `twMerge`. |
| `asChild` | `boolean` | `false` | Merges props onto its immediate child instead of rendering a `<button>`. |

## Basic Usage

```tsx
<ButtonFilter>All</ButtonFilter>
```

## Active State

```tsx
<ButtonFilter isActive>Selected</ButtonFilter>
<ButtonFilter isActive={false}>Not Selected</ButtonFilter>
```

## Sizes

```tsx
<ButtonFilter size={ButtonBaseSize.Sm}>Small</ButtonFilter>
<ButtonFilter size={ButtonBaseSize.Md}>Medium</ButtonFilter>
<ButtonFilter size={ButtonBaseSize.Lg}>Large</ButtonFilter>
```

## With Icons

```tsx
import { IconName } from "@metamask/design-system-react";

<ButtonFilter startIconName={IconName.Filter}>Filter</ButtonFilter>
<ButtonFilter endIconName={IconName.ArrowDown}>Sort</ButtonFilter>
<ButtonFilter startIconName={IconName.Check} isActive>Applied</ButtonFilter>
```

## Filter Group Pattern

```tsx
<div className="flex gap-2 flex-wrap">
  <ButtonFilter isActive startIconName={IconName.Check}>All</ButtonFilter>
  <ButtonFilter>Tokens</ButtonFilter>
  <ButtonFilter>NFTs</ButtonFilter>
  <ButtonFilter>DeFi</ButtonFilter>
</div>
```

## Disabled & Loading

```tsx
<ButtonFilter isDisabled>Disabled</ButtonFilter>
<ButtonFilter isLoading loadingText="Loading…">Filter</ButtonFilter>
```

## Related Components

- [ButtonBase](./ButtonBase.md) — Base component that ButtonFilter extends.
- [Button](./Button.md) — General-purpose multi-variant button.
- [ButtonIcon](./ButtonIcon.md) — Icon-only button variant.

## Gotchas

- ButtonFilter does **not** manage toggle state internally. You must control `isActive` via React state and an `onClick` handler.
- The active/inactive styling is applied via Tailwind classes (`bg-icon-default text-icon-inverse` vs `bg-background-muted text-default`). Custom `className` values are merged with `twMerge`, so conflicting utility classes will be resolved correctly.
- Default size is `ButtonBaseSize.Lg` (48px), inherited from ButtonBase.
