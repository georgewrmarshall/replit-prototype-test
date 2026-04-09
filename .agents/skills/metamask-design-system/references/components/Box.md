# Box

Foundational layout primitive that replaces raw `<div>` elements. Supports flexbox layout, spacing (margin/padding 0–12), borders, background colors, and polymorphism via `asChild` (Radix Slot).

## Import

```tsx
import {
  Box,
  BoxFlexDirection,
  BoxFlexWrap,
  BoxAlignItems,
  BoxJustifyContent,
  BoxBackgroundColor,
  BoxBorderColor,
} from "@metamask/design-system-react";
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `flexDirection` | `BoxFlexDirection` | — | Flex direction. Automatically adds `display: flex`. |
| `flexWrap` | `BoxFlexWrap` | — | Flex wrap behavior. |
| `gap` | `BoxSpacing` (0–12) | — | Gap between children (0px–48px). |
| `alignItems` | `BoxAlignItems` | — | Cross-axis alignment. |
| `justifyContent` | `BoxJustifyContent` | — | Main-axis alignment. |
| `padding` | `BoxSpacing` (0–12) | — | Padding on all sides. |
| `paddingTop` | `BoxSpacing` (0–12) | — | Top padding. |
| `paddingRight` | `BoxSpacing` (0–12) | — | Right padding. |
| `paddingBottom` | `BoxSpacing` (0–12) | — | Bottom padding. |
| `paddingLeft` | `BoxSpacing` (0–12) | — | Left padding. |
| `paddingHorizontal` | `BoxSpacing` (0–12) | — | Left + right padding. |
| `paddingVertical` | `BoxSpacing` (0–12) | — | Top + bottom padding. |
| `margin` | `BoxSpacing` (0–12) | — | Margin on all sides. |
| `marginTop` | `BoxSpacing` (0–12) | — | Top margin. |
| `marginRight` | `BoxSpacing` (0–12) | — | Right margin. |
| `marginBottom` | `BoxSpacing` (0–12) | — | Bottom margin. |
| `marginLeft` | `BoxSpacing` (0–12) | — | Left margin. |
| `marginHorizontal` | `BoxSpacing` (0–12) | — | Left + right margin. |
| `marginVertical` | `BoxSpacing` (0–12) | — | Top + bottom margin. |
| `borderWidth` | `BoxBorderWidth` (0, 1, 2, 4, 8) | — | Border width in px. |
| `borderColor` | `BoxBorderColor` | — | Border color from design tokens. |
| `backgroundColor` | `BoxBackgroundColor` | — | Background color from design tokens. |
| `className` | `string` | `''` | Additional CSS classes. |
| `asChild` | `boolean` | `false` | When true, merges props onto its immediate child via Radix Slot instead of rendering a `<div>`. |

Also accepts all standard HTML `<div>` attributes (e.g. `style`, `onClick`, `ref`).

## Enums

### BoxFlexDirection
| Key | Value |
|-----|-------|
| `Row` | `"flex-row"` |
| `RowReverse` | `"flex-row-reverse"` |
| `Column` | `"flex-col"` |
| `ColumnReverse` | `"flex-col-reverse"` |

### BoxFlexWrap
| Key | Value |
|-----|-------|
| `NoWrap` | `"flex-nowrap"` |
| `Wrap` | `"flex-wrap"` |
| `WrapReverse` | `"flex-wrap-reverse"` |

### BoxAlignItems
| Key | Value |
|-----|-------|
| `Start` | `"items-start"` |
| `Center` | `"items-center"` |
| `End` | `"items-end"` |
| `Stretch` | `"items-stretch"` |
| `Baseline` | `"items-baseline"` |

### BoxJustifyContent
| Key | Value |
|-----|-------|
| `Start` | `"justify-start"` |
| `Center` | `"justify-center"` |
| `End` | `"justify-end"` |
| `Between` | `"justify-between"` |
| `Around` | `"justify-around"` |
| `Evenly` | `"justify-evenly"` |

### BoxBackgroundColor
Common values (full list in source):
- `BackgroundDefault`, `BackgroundAlternative`, `BackgroundSection`, `BackgroundSubsection`, `BackgroundMuted`
- `PrimaryDefault`, `PrimaryAlternative`, `PrimaryMuted`, `PrimaryInverse`
- `ErrorDefault`, `ErrorMuted`, `WarningDefault`, `WarningMuted`
- `SuccessDefault`, `SuccessMuted`, `InfoDefault`, `InfoMuted`
- `Transparent`

### BoxBorderColor
Common values (full list in source):
- `BorderDefault`, `BorderMuted`, `BackgroundDefault`
- `PrimaryDefault`, `PrimaryAlternative`, `PrimaryMuted`, `PrimaryInverse`
- `ErrorDefault`, `WarningDefault`, `SuccessDefault`, `InfoDefault`
- `Transparent`

### BoxSpacing
Type alias: `0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12`

Maps to a spacing scale from 0px to 48px.

### BoxBorderWidth
Type alias: `0 | 1 | 2 | 4 | 8`

Maps to border widths in pixels.

## Usage Examples

### Basic Box
```tsx
<Box padding={4} backgroundColor={BoxBackgroundColor.BackgroundDefault}>
  <Text variant={TextVariant.BodyMd}>Content inside a box</Text>
</Box>
```

### Flex Row Layout
```tsx
<Box
  flexDirection={BoxFlexDirection.Row}
  gap={2}
  alignItems={BoxAlignItems.Center}
  padding={4}
>
  <Box padding={2} backgroundColor={BoxBackgroundColor.PrimaryMuted}>Item 1</Box>
  <Box padding={2} backgroundColor={BoxBackgroundColor.PrimaryMuted}>Item 2</Box>
</Box>
```

### Flex Column Layout
```tsx
<Box
  flexDirection={BoxFlexDirection.Column}
  gap={4}
  padding={4}
>
  <Box padding={2} backgroundColor={BoxBackgroundColor.BackgroundAlternative}>Row 1</Box>
  <Box padding={2} backgroundColor={BoxBackgroundColor.BackgroundAlternative}>Row 2</Box>
</Box>
```

### With Border
```tsx
<Box
  padding={4}
  borderWidth={1}
  borderColor={BoxBorderColor.BorderDefault}
  backgroundColor={BoxBackgroundColor.BackgroundDefault}
>
  Bordered content
</Box>
```

### Directional Spacing
```tsx
<Box
  paddingHorizontal={6}
  paddingVertical={2}
  marginBottom={4}
>
  Asymmetric spacing
</Box>
```

### asChild Polymorphism
```tsx
<Box
  asChild
  padding={4}
  backgroundColor={BoxBackgroundColor.BackgroundAlternative}
>
  <section>
    <Text>Renders as a section element instead of a div</Text>
  </section>
</Box>
```

### Card Pattern (Nested Boxes)
```tsx
<Box
  flexDirection={BoxFlexDirection.Column}
  gap={4}
  padding={4}
  borderWidth={1}
  borderColor={BoxBorderColor.BorderDefault}
  backgroundColor={BoxBackgroundColor.BackgroundDefault}
>
  <Text variant={TextVariant.HeadingSm}>Card Title</Text>
  <Box
    flexDirection={BoxFlexDirection.Row}
    gap={4}
  >
    <Box padding={4} backgroundColor={BoxBackgroundColor.BackgroundAlternative} style={{ flex: 1 }}>
      Left
    </Box>
    <Box padding={4} backgroundColor={BoxBackgroundColor.BackgroundAlternative} style={{ flex: 2 }}>
      Right
    </Box>
  </Box>
</Box>
```

## Gotchas

- Setting `flexDirection` automatically adds `display: flex`. Without it, Box renders as a standard block `<div>`.
- `BoxSpacing` values (0–12) map to a design-token spacing scale, not raw pixel values.
- `borderWidth` only accepts 0, 1, 2, 4, or 8 — not arbitrary values.
- `paddingHorizontal`/`paddingVertical` are shorthand for left+right / top+bottom. Per-side props take precedence when both are set.
- Same applies to `marginHorizontal`/`marginVertical`.
- `asChild` uses Radix Slot — the Box must have exactly one direct child element.
- `className` is merged with generated Tailwind classes via `twMerge`, so custom classes can override design-token styles.

## Related Components

- **Text** — Typography primitive, often used as a child of Box.
- **Button** / **ButtonBase** — Action elements commonly laid out inside Box containers.
