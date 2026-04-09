# BannerBase

Base banner/notification component that provides the structural foundation for all banner variants (e.g. `BannerAlert`). Renders a horizontal layout with optional start accessory, title, description, children, action button, and close button.

## Import

```tsx
import { BannerBase } from "@metamask/design-system-react";
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `ReactNode` | — | Title rendered at the top of the banner body. When a string, wrapped in `Text` with `BodyMd` variant and `Medium` font weight. |
| `description` | `ReactNode` | — | Description rendered below the title. When a string, wrapped in `Text` with `BodySm` variant. |
| `children` | `ReactNode` | — | Custom content rendered below the description. When a string, wrapped in `Text` with `BodyMd` variant. |
| `startAccessory` | `ReactNode` | — | Element rendered at the start (left) of the banner, typically an `AvatarIcon`. |
| `actionButtonLabel` | `string` | — | Label text for the action button. Only rendered when `actionButtonOnClick` is provided. |
| `actionButtonOnClick` | `MouseEventHandler<HTMLButtonElement>` | — | Click handler for the action button. Providing this renders a `Button` (size `Md`) below the content. |
| `actionButtonProps` | `Partial<ButtonProps>` | — | Additional props passed to the action `Button` (excludes `children`, `onClick`, `variant`). |
| `onClose` | `MouseEventHandler<HTMLButtonElement>` | — | Click handler for the close button. Providing this (or `closeButtonProps`) renders a close `ButtonIcon`. |
| `closeButtonProps` | `object` | — | Additional props for the close `ButtonIcon`. Includes optional `data-testid` and `onClick`. |
| `titleProps` | `Partial<TextProps>` | — | Additional props for the title `Text` component (only when title is a string). |
| `descriptionProps` | `Partial<TextProps>` | — | Additional props for the description `Text` component (only when description is a string). |
| `childrenWrapperProps` | `Partial<TextProps>` | — | Additional props for the children wrapper `Text` component (only when children is a string). |
| `className` | `string` | — | Additional CSS class names. Merged with the default `rounded-sm` class. |

Inherits all `BoxProps` (except `children`) — supports `padding`, `backgroundColor`, `flexDirection`, etc.

## Basic Usage

```tsx
<BannerBase
  title="Banner Title"
  description="This is a description of the banner content."
/>
```

## With Start Accessory

Use `AvatarIcon` as the `startAccessory` to add a contextual icon:

```tsx
import {
  BannerBase,
  AvatarIcon,
  AvatarIconSeverity,
  AvatarIconSize,
  IconName,
} from "@metamask/design-system-react";

<BannerBase
  title="Information"
  description="This banner includes a start accessory icon."
  startAccessory={
    <AvatarIcon
      iconName={IconName.Info}
      severity={AvatarIconSeverity.Info}
      size={AvatarIconSize.Md}
    />
  }
/>
```

## With Action Button

Provide `actionButtonOnClick` and `actionButtonLabel` to render an action button:

```tsx
<BannerBase
  title="Update available"
  description="A new version is available."
  actionButtonLabel="Update now"
  actionButtonOnClick={() => handleUpdate()}
/>
```

## With Close Button

Provide `onClose` to render a close (dismiss) button:

```tsx
<BannerBase
  title="Notification"
  description="You can dismiss this banner."
  onClose={() => handleDismiss()}
/>
```

## Full Featured

Combining start accessory, action button, and close button:

```tsx
<BannerBase
  title="Security alert"
  description="We detected a potential phishing attempt."
  actionButtonLabel="Learn more"
  actionButtonOnClick={() => handleLearnMore()}
  onClose={() => handleDismiss()}
  startAccessory={
    <AvatarIcon
      iconName={IconName.Warning}
      severity={AvatarIconSeverity.Warning}
      size={AvatarIconSize.Md}
    />
  }
/>
```

## Layout Details

- Uses `Box` with `flexDirection: row`, `alignItems: start`, `gap: 2`, `padding: 3`, `backgroundColor: BackgroundDefault`.
- Close button is rendered with `ButtonIcon` (size `Sm`, icon `Close`), positioned at the end with `ml-3 self-start`.
- Action button is rendered with `Button` (size `Md`), with `mt-4` spacing.
- Description gets `mt-1` spacing when a title is also present.

## Gotchas

- **Action button requires `actionButtonOnClick`**: Setting `actionButtonLabel` alone does not render the action button. You must also provide `actionButtonOnClick` for the button to appear.
- **Close button renders from either prop**: The close button appears when `onClose` OR `closeButtonProps` is provided. If both are set, `onClose` takes precedence as the click handler.
- **`actionButtonProps` excludes `children`, `onClick`, and `variant`**: These are controlled internally. Use `actionButtonProps` for states like `isDanger`, `isDisabled`, and `isLoading`.
- **String vs ReactNode content**: When `title`, `description`, or `children` is a string, it is automatically wrapped in a `Text` component with preset styling. Pass a ReactNode to override the wrapper entirely.

## Related Components

- **BannerAlert** — extends BannerBase with severity levels (Info, Warning, Error, Success) and corresponding styling/colors.
- **AvatarIcon** — commonly used as `startAccessory`.
- **Button** — used internally for the action button.
- **ButtonIcon** — used internally for the close button.
- **Box** — the underlying layout primitive.
- **Text** — used internally for string title/description/children.
