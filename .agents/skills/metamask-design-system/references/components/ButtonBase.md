# ButtonBase

Base button component used internally by `Button` (which provides `Primary`, `Secondary`, and `Tertiary` variants via the `ButtonVariant` enum). Provides core button functionality including sizing, loading state, icons, accessories, and accessibility. Use `Button` with variants for most cases; use `ButtonBase` when building custom button styles.

## Import

```tsx
import { ButtonBase, ButtonBaseSize } from "@metamask/design-system-react";
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | **required** | Content rendered inside the button |
| `size` | `ButtonBaseSize` | `ButtonBaseSize.Lg` | Button size: `Sm` (32px), `Md` (40px), `Lg` (48px) |
| `isFullWidth` | `boolean` | `false` | Makes the button span the full width of its container |
| `isDisabled` | `boolean` | `false` | Disables the button (opacity 50%, cursor not-allowed, tabIndex -1) |
| `isLoading` | `boolean` | `false` | Shows a loading spinner and disables interaction |
| `loadingText` | `string` | `undefined` | Text displayed next to the spinner during loading |
| `loadingTextProps` | `Partial<TextProps>` | `undefined` | Props forwarded to the loading text `Text` component |
| `loadingIconProps` | `Partial<IconProps>` | `undefined` | Props forwarded to the loading spinner `Icon` |
| `startIconName` | `IconName` | `undefined` | Icon displayed before the button label |
| `startIconProps` | `Partial<IconProps>` | `undefined` | Props forwarded to the start icon |
| `startAccessory` | `ReactNode` | `undefined` | Custom element displayed before the label (alternative to `startIconName`) |
| `endIconName` | `IconName` | `undefined` | Icon displayed after the button label |
| `endIconProps` | `Partial<IconProps>` | `undefined` | Props forwarded to the end icon |
| `endAccessory` | `ReactNode` | `undefined` | Custom element displayed after the label (alternative to `endIconName`) |
| `textProps` | `Partial<TextProps>` | `undefined` | Props forwarded to the `Text` wrapper when `children` is a string |
| `asChild` | `boolean` | `false` | Merges props onto immediate child via Radix Slot instead of rendering a `<button>` |
| `className` | `string` | `undefined` | Additional CSS classes merged with defaults via `twMerge` |
| `style` | `CSSProperties` | `undefined` | Inline styles (use sparingly) |

Accessibility props: `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-pressed`, `aria-expanded`, `aria-controls`, `aria-haspopup`.

## Basic Usage

```tsx
<ButtonBase>Click me</ButtonBase>
```

## Sizes

```tsx
<ButtonBase size={ButtonBaseSize.Sm}>Small (32px)</ButtonBase>
<ButtonBase size={ButtonBaseSize.Md}>Medium (40px)</ButtonBase>
<ButtonBase size={ButtonBaseSize.Lg}>Large (48px)</ButtonBase>
```

## With Icons

```tsx
import { IconName } from "@metamask/design-system-react";

<ButtonBase startIconName={IconName.Add}>Add Item</ButtonBase>
<ButtonBase endIconName={IconName.Arrow2Right}>Next</ButtonBase>
<ButtonBase startIconName={IconName.Arrow2Left} endIconName={IconName.Arrow2Right}>
  Transfer
</ButtonBase>
```

## With Accessories

Use `startAccessory` and `endAccessory` for custom elements in icon slots:

```tsx
import { Icon, IconName, IconSize } from "@metamask/design-system-react";

<ButtonBase startAccessory={<Icon name={IconName.Add} size={IconSize.Sm} />}>
  Custom Start
</ButtonBase>
<ButtonBase endAccessory={<Icon name={IconName.Arrow2Right} size={IconSize.Sm} />}>
  Custom End
</ButtonBase>
```

## Loading State

```tsx
<ButtonBase isLoading loadingText="Submitting…">Submit</ButtonBase>
<ButtonBase isLoading>Submit</ButtonBase>
```

## Disabled State

```tsx
<ButtonBase isDisabled>Disabled</ButtonBase>
```

## Full Width

```tsx
<ButtonBase isFullWidth>Full Width</ButtonBase>
```

## Polymorphism with asChild

```tsx
<ButtonBase asChild>
  <a href="/home">Go Home</a>
</ButtonBase>
```

## Styling

Default classes: `inline-flex items-center justify-center rounded-xl px-4 font-medium text-default bg-muted min-w-20 overflow-hidden`. Interactive buttons get `transition-all duration-100 ease-linear active:scale-[0.97]`.

## Related Components

- **Button** — Higher-level button with `Primary`, `Secondary`, `Tertiary` variants (via `ButtonVariant` enum). Prefer this for standard use.
- **ButtonIcon** — Icon-only button.
- **ButtonHero** — Hero-style accent button.
- **ButtonFilter** — Filter/chip toggle button.
- **TextButton** — Inline text link button.

## Gotchas

- Default size is `Lg` (48px), not `Md`.
- When `isLoading` is true, the original `children` are rendered invisibly to preserve button width.
- `isDisabled` and `isLoading` both set `cursor-not-allowed`, but only `isDisabled` reduces opacity.
- When using `asChild`, the `disabled` HTML attribute is not set — the component relies on `aria-disabled` instead.
