# Text

Typography primitive for all text rendering. Use instead of raw `<p>`, `<span>`, `<h1>`, etc.

## Import

```tsx
import {
  Text,
  TextVariant,
  TextColor,
  FontWeight,
  FontFamily,
  FontStyle,
  TextTransform,
  TextAlign,
  OverflowWrap,
} from "@metamask/design-system-react";
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `TextVariant` | `TextVariant.BodyMd` | Controls font size, line height, letter spacing, and default HTML element |
| `color` | `TextColor` | `TextColor.TextDefault` | Sets text color using design tokens |
| `children` | `React.ReactNode` | **required** | Text content or elements to render |
| `fontWeight` | `FontWeight` | Per-variant default | Overrides font weight: Regular (400), Medium (500), Bold (600) |
| `fontFamily` | `FontFamily` | `FontFamily.Default` | Font family: Default (Geist), Accent (MM Sans), Hero (MM Poly) |
| `fontStyle` | `FontStyle` | — | Normal or Italic |
| `textTransform` | `TextTransform` | — | Uppercase, Lowercase, Capitalize, Normal |
| `textAlign` | `TextAlign` | — | Left, Center, Right, Justify |
| `overflowWrap` | `OverflowWrap` | — | BreakWord, Anywhere, Normal |
| `ellipsis` | `boolean` | `false` | Truncates overflowing text with ellipsis |
| `asChild` | `boolean` | `false` | Merges props onto immediate child instead of rendering default element |
| `className` | `string` | — | Additional CSS classes |
| `style` | `React.CSSProperties` | — | Inline styles |
| `data-testid` | `string` | — | Test ID for testing |

## Variant → HTML Element Mapping

| Variant | Default Element | Default Weight |
|---------|----------------|----------------|
| `DisplayLg` | `<h1>` | Bold (→ Medium on md+) |
| `DisplayMd` | `<h1>` | Bold (→ Medium on md+) |
| `HeadingLg` | `<h2>` | Bold |
| `HeadingMd` | `<h3>` | Bold |
| `HeadingSm` | `<h4>` | Bold |
| `BodyLg` | `<p>` | Medium |
| `BodyMd` | `<p>` | Regular |
| `BodySm` | `<p>` | Regular |
| `BodyXs` | `<p>` | Regular |
| `PageHeading` | `<h1>` | Bold |
| `SectionHeading` | `<h2>` | Bold |
| `ButtonLabelMd` | `<span>` | Medium |
| `ButtonLabelLg` | `<span>` | Medium |
| `AmountDisplayLg` | `<span>` | Bold (→ Medium on md+) |

All variants use responsive font sizes (small screen → large screen at `md` breakpoint).

## Basic Usage

```tsx
<Text variant={TextVariant.BodyMd} color={TextColor.TextDefault}>
  Hello, world!
</Text>
```

## Variant Examples

### Display

```tsx
<Text variant={TextVariant.DisplayLg} color={TextColor.TextDefault}>
  Large Display Heading
</Text>
```

### Headings

```tsx
<Text variant={TextVariant.HeadingLg} color={TextColor.TextDefault}>
  Section Title
</Text>
<Text variant={TextVariant.HeadingSm} color={TextColor.TextAlternative}>
  Subsection
</Text>
```

### Body Text

```tsx
<Text variant={TextVariant.BodyMd} color={TextColor.TextDefault}>
  Standard paragraph text.
</Text>
<Text variant={TextVariant.BodyXs} color={TextColor.TextMuted}>
  Fine print or caption text.
</Text>
```

### Special Variants

```tsx
<Text variant={TextVariant.AmountDisplayLg} color={TextColor.TextDefault}>
  $1,234.56
</Text>
<Text variant={TextVariant.SectionHeading} color={TextColor.TextDefault}>
  Section Heading
</Text>
```

## Color Examples

```tsx
<Text variant={TextVariant.BodyMd} color={TextColor.PrimaryDefault}>
  Interactive link-style text
</Text>
<Text variant={TextVariant.BodyMd} color={TextColor.ErrorDefault}>
  Error message text
</Text>
<Text variant={TextVariant.BodyMd} color={TextColor.SuccessDefault}>
  Success confirmation
</Text>
```

## Font Weight Override

```tsx
<Text variant={TextVariant.BodyMd} color={TextColor.TextDefault} fontWeight={FontWeight.Bold}>
  Bold body text
</Text>
```

## Font Family

```tsx
<Text variant={TextVariant.HeadingMd} color={TextColor.TextDefault} fontFamily={FontFamily.Accent}>
  Accent font heading (MM Sans)
</Text>
<Text variant={TextVariant.HeadingMd} color={TextColor.TextDefault} fontFamily={FontFamily.Hero}>
  Hero font heading (MM Poly)
</Text>
```

## Text Transform

```tsx
<Text variant={TextVariant.BodySm} color={TextColor.TextDefault} textTransform={TextTransform.Uppercase}>
  uppercase label
</Text>
```

## Ellipsis Truncation

```tsx
<div style={{ maxWidth: 200 }}>
  <Text variant={TextVariant.BodyMd} color={TextColor.TextDefault} ellipsis>
    This long text will be truncated with an ellipsis
  </Text>
</div>
```

## Polymorphism with asChild

Use `asChild` to render Text styles on a different element (e.g., an anchor tag):

```tsx
<Text variant={TextVariant.BodyMd} color={TextColor.PrimaryDefault} asChild>
  <a href="/page">Styled link</a>
</Text>
```

## Related Components

- **Box** — Layout primitive, often used as a container for Text
- **TextButton** — Inline text link/button with underline, uses Text variants internally
- **Button** — Contains ButtonLabelMd/ButtonLabelLg text internally

## Gotchas

- Each variant maps to a specific HTML element. Use `asChild` if you need a different element.
- `ellipsis` requires the parent to have a constrained width (e.g., `maxWidth` or flex layout) to take effect.
- Font sizes are responsive — they change at the `md` breakpoint. Display and AmountDisplay variants also change font weight at `md`.
- `TextColor.TextMuted` is noted as "not accessible" — avoid for important content.
- The `fontWeight` prop overrides the variant's default weight. If omitted, the variant's built-in weight is used.
