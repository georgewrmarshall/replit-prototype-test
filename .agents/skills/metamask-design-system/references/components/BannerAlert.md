# BannerAlert

Alert banner with semantic severity levels (Info, Warning, Success, Danger). Extends `BannerBase` with automatic icon, color, and left-border styling based on severity. Use for contextual messages that inform, warn, or alert users.

## Import

```tsx
import { BannerAlert, BannerAlertSeverity } from "@metamask/design-system-react";
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `severity` | `BannerAlertSeverity` | `BannerAlertSeverity.Info` | Semantic severity. Controls icon, icon color, background color, and left border color. |
| `title` | `ReactNode` | — | Optional title rendered at the top of the banner body (bold). |
| `description` | `ReactNode` | — | Optional description rendered below the title. |
| `children` | `ReactNode` | — | Optional custom content rendered below the description. |
| `actionButtonLabel` | `string` | — | Label for the optional action button. |
| `actionButtonOnClick` | `MouseEventHandler<HTMLButtonElement>` | — | Click handler for the action button. Required when `actionButtonLabel` is provided. |
| `actionButtonProps` | `object` | — | Additional props passed to the action `<Button>`. |
| `onClose` | `MouseEventHandler<HTMLButtonElement>` | — | Click handler for the close button. When provided, a close icon button is rendered. |
| `closeButtonProps` | `object` | — | Additional props passed to the close `<ButtonIcon>`. |
| `iconProps` | `Omit<IconProps, 'name' \| 'size' \| 'color'>` | — | Additional props passed to the severity icon (cannot override name, size, or color). |
| `titleProps` | `Partial<TextProps>` | — | Additional props passed to the title `<Text>`. |
| `descriptionProps` | `Partial<TextProps>` | — | Additional props passed to the description `<Text>`. |
| `childrenWrapperProps` | `Partial<TextProps>` | — | Additional props passed to the wrapper around `children` content. |
| `startAccessory` | `ReactNode` | *(set by severity)* | Start accessory slot. Automatically set to the severity icon by BannerAlert; not typically overridden. |
| `className` | `string` | — | Additional CSS class names (merged via `twMerge`). |

Also accepts all `BoxProps` (except `children`) for layout customization (padding, margin, etc.).

> **Build note:** The Storybook build requires `PORT=6006 BASE_PATH=/` environment variables (set in `vite.config.ts`). Run: `PORT=6006 BASE_PATH=/ pnpm --filter @workspace/storybook run build-storybook`

## Severity Variants

| Severity | Value | Icon | Icon Color | Background | Border |
|----------|-------|------|------------|------------|--------|
| Info | `"info"` | `Info` | `PrimaryDefault` | `PrimaryMuted` | `PrimaryDefault` |
| Success | `"success"` | `Confirmation` | `SuccessDefault` | `SuccessMuted` | `SuccessDefault` |
| Warning | `"warning"` | `Danger` | `WarningDefault` | `WarningMuted` | `WarningDefault` |
| Danger | `"danger"` | `Danger` | `ErrorDefault` | `ErrorMuted` | `ErrorDefault` |

## Basic Usage

```tsx
<BannerAlert
  severity={BannerAlertSeverity.Info}
  title="Informational"
  description="This is an informational banner alert."
/>
```

## Severity Examples

```tsx
<BannerAlert
  severity={BannerAlertSeverity.Success}
  title="Success"
  description="The operation completed successfully."
/>

<BannerAlert
  severity={BannerAlertSeverity.Warning}
  title="Warning"
  description="Please review this information carefully."
/>

<BannerAlert
  severity={BannerAlertSeverity.Danger}
  title="Danger"
  description="Something went wrong. Please try again."
/>
```

## With Action Button

```tsx
<BannerAlert
  severity={BannerAlertSeverity.Warning}
  title="Action required"
  description="Please update your settings to continue."
  actionButtonLabel="Update Settings"
  actionButtonOnClick={() => console.log("clicked")}
/>
```

## With Close Button

```tsx
<BannerAlert
  severity={BannerAlertSeverity.Info}
  title="Dismissible banner"
  description="Click the close button to dismiss this banner."
  onClose={() => console.log("closed")}
/>
```

## With Action + Close

```tsx
<BannerAlert
  severity={BannerAlertSeverity.Success}
  title="Complete setup"
  description="Finish setting up your account."
  actionButtonLabel="Complete Setup"
  actionButtonOnClick={() => {}}
  onClose={() => {}}
/>
```

## Action Button States

The action button inherits `isDisabled`, `isLoading`, and `isDanger` states from the underlying `Button` component via `actionButtonProps`.

```tsx
<BannerAlert
  severity={BannerAlertSeverity.Info}
  title="Disabled action"
  description="The action button is disabled."
  actionButtonLabel="Disabled"
  actionButtonOnClick={() => {}}
  actionButtonProps={{ isDisabled: true }}
/>

<BannerAlert
  severity={BannerAlertSeverity.Info}
  title="Loading action"
  description="The action is in progress."
  actionButtonLabel="Loading…"
  actionButtonOnClick={() => {}}
  actionButtonProps={{ isLoading: true }}
/>

<BannerAlert
  severity={BannerAlertSeverity.Danger}
  title="Destructive action"
  description="This action cannot be undone."
  actionButtonLabel="Delete"
  actionButtonOnClick={() => {}}
  actionButtonProps={{ isDanger: true }}
/>
```

## With Custom Children

```tsx
<BannerAlert severity={BannerAlertSeverity.Info} title="Custom content">
  <div style={{ marginTop: 8 }}>
    <em>Custom child content rendered below the description.</em>
  </div>
</BannerAlert>
```

## Related Components

- **BannerBase** — The underlying base component. Use directly when you need a banner without severity-based styling.
- **Box** — Layout primitive used internally for structure.
- **Icon** — The severity icon rendered automatically in the start accessory slot.
- **Button** — Used for the action button.
- **ButtonIcon** — Used for the close button.

## Gotchas

- The `iconProps` prop cannot override `name`, `size`, or `color` — these are determined by the `severity` prop.
- The action button renders only when `actionButtonOnClick` is provided. Setting `actionButtonLabel` alone has no visual effect.
- The close button renders when either `onClose` or `closeButtonProps` is provided.
- The component always renders a 4px left border colored by severity, applied via `border-l-4` Tailwind class.
