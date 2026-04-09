# Input

A text input component styled with the MetaMask design system. Renders a native `<input>` element with design tokens for colors, typography, borders, and focus states. Supports all standard HTML input attributes via prop spreading.

## Import

```tsx
import { Input } from "@metamask/design-system-react";
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `textVariant` | `TextVariant` | `TextVariant.BodyMd` | Typography variant controlling font size, style, and weight of the input text. |
| `isDisabled` | `boolean` | `false` | Disables the input (sets `cursor-not-allowed` and `opacity-50`). Maps to the native `disabled` attribute. |
| `isReadonly` | `boolean` | `false` | Makes the input read-only. Maps to the native `readOnly` attribute. |
| `className` | `string` | — | Additional CSS classes merged via `twMerge`. |
| `style` | `React.CSSProperties` | — | Inline styles applied to the input element. |
| `...rest` | `ComponentPropsWithoutRef<'input'>` | — | All standard HTML input attributes (`placeholder`, `type`, `value`, `onChange`, `name`, etc.) except `disabled` and `readOnly` (use `isDisabled`/`isReadonly` instead). |

## Ref

`Input` uses `forwardRef` and exposes an `HTMLInputElement` ref.

```tsx
const inputRef = useRef<HTMLInputElement>(null);
<Input ref={inputRef} placeholder="Focusable" />
```

## Basic Usage

```tsx
import { Input } from "@metamask/design-system-react";

<Input placeholder="Enter text..." />
```

## Variants

### Text Variants

Control the typography with `textVariant`. Any `TextVariant` value is accepted, but body variants are most common for inputs.

```tsx
import { Input, TextVariant } from "@metamask/design-system-react";

<Input placeholder="Extra small" textVariant={TextVariant.BodyXs} />
<Input placeholder="Small" textVariant={TextVariant.BodySm} />
<Input placeholder="Medium (default)" textVariant={TextVariant.BodyMd} />
<Input placeholder="Large" textVariant={TextVariant.BodyLg} />
```

### Disabled State

```tsx
<Input placeholder="Cannot edit" isDisabled />
```

### Read-only State

```tsx
<Input value="Fixed value" isReadonly />
```

### Input Types

All native input types are supported via the `type` prop.

```tsx
<Input type="text" placeholder="Text" />
<Input type="password" placeholder="Password" />
<Input type="email" placeholder="Email" />
<Input type="number" placeholder="Number" />
<Input type="search" placeholder="Search" />
```

## Styling Details

The component applies the following default Tailwind classes:

- `w-full` — full width
- `rounded` — border radius
- `border border-transparent` — transparent border by default
- `bg-default` — default background from design tokens
- `text-default` — default text color from design tokens
- `placeholder:text-alternative` — placeholder uses alternative text color
- `focus:border-primary-default` — primary color border on focus
- `outline-none` — no browser outline
- `transition-colors` — smooth color transitions

Additional classes can be passed via `className` and are merged with `twMerge`.

## Gotchas

- Use `isDisabled` and `isReadonly` instead of the native `disabled` and `readOnly` attributes. The native attributes are omitted from the prop types.
- The component does not include built-in padding or height — you may need to add padding via `className` depending on your layout.
- `textVariant` controls both font style and font weight via internal class maps from the `Text` component constants.
- The component is unstyled regarding error states — wrap it in a form field pattern with your own error border/message if needed.

## Related Components

- [Text](./Text.md) — Typography primitive; `Input` reuses Text's font variant class maps internally.
- [Box](./Box.md) — Layout primitive often used to wrap inputs with labels, icons, or error messages.
- [Checkbox](./Checkbox.md) — Another form input component in the design system.
