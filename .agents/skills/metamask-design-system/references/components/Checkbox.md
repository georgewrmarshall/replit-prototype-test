# Checkbox

Fully controlled checkbox input component with label support, disabled and invalid states, and keyboard accessibility.

## Import

```tsx
import { Checkbox } from "@metamask/design-system-react";
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | **required** | Unique identifier for the checkbox input element. Used for the input's `id` and the label's `htmlFor`. |
| `isSelected` | `boolean` | **required** | Whether the checkbox is currently selected. Fully controlled — manage state in the parent. |
| `onChange` | `(isSelected: boolean) => void` | **required** | Callback fired when the checked state changes. Receives the new boolean value. |
| `isDisabled` | `boolean` | `false` | Disables the checkbox when true. Reduces opacity and prevents interaction. |
| `isInvalid` | `boolean` | `false` | Displays the invalid/error state (red border) when true. |
| `label` | `ReactNode \| string` | — | Text or React node rendered as a label beside the checkbox. |
| `labelProps` | `Partial<TextProps>` | — | Props passed to the label's Text component (excluding `children`). |
| `inputProps` | `object` | — | Additional props passed to the underlying `<input>` element. Supports `data-*` attributes. |
| `checkboxContainerProps` | `object` | — | Props passed to the container div wrapping the checkbox icon. |
| `checkedIconProps` | `Partial<IconProps>` | — | Props passed to the check Icon component inside the checkbox. |
| `className` | `string` | — | Additional CSS classes merged via `twMerge`. |
| `style` | `CSSProperties` | — | Inline styles for the outer container. |

## Basic Usage

```tsx
const [accepted, setAccepted] = useState(false);

<Checkbox
  id="terms"
  isSelected={accepted}
  label="I accept the terms and conditions"
  onChange={setAccepted}
/>
```

## Variants

### Selected

```tsx
<Checkbox
  id="selected-example"
  isSelected={true}
  label="Selected checkbox"
  onChange={handleChange}
/>
```

### Disabled

```tsx
<Checkbox
  id="disabled-example"
  isSelected={false}
  isDisabled
  label="Disabled checkbox"
  onChange={handleChange}
/>
```

### Disabled & Selected

```tsx
<Checkbox
  id="disabled-selected"
  isSelected={true}
  isDisabled
  label="Cannot be unchecked"
  onChange={handleChange}
/>
```

### Invalid / Error

```tsx
<Checkbox
  id="invalid-example"
  isSelected={false}
  isInvalid
  label="This field is required"
  onChange={handleChange}
/>
```

### Without Label

```tsx
<Checkbox
  id="no-label"
  isSelected={checked}
  onChange={setChecked}
/>
```

## Visual Details

- Checkbox size: 24×24px (`size-6`)
- Border: 2px solid, rounded
- Selected state: `bg-primary-default` background with white check icon (`IconSize.Sm`)
- Invalid state: `border-error-default` border color (only when unselected)
- Disabled state: 50% opacity with `cursor-not-allowed`
- Hover/active states with color shifts and `scale-95` press effect
- Focus-visible outline via peer focus on the hidden input

## Accessibility

- Uses a hidden native `<input type="checkbox">` for full keyboard and screen reader support
- Supports `Enter` key to toggle (in addition to `Space`)
- `aria-invalid` is set when `isInvalid` is true
- The `ref` exposes a `toggle()` method via `useImperativeHandle`

## Related Components

- **Icon** — Used internally for the check mark (`IconName.Check`)
- **Text** — Used internally for the label rendering
