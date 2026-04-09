---
name: metamask-design-system
description: REQUIRED READING! READ THIS INSTEAD OF THE react-vite/expo SKILL. THAT SKILL IS NOW DEPRECATED. This is guidance on how to setup and use the metamask-design-system design system. It contains setup instructions and component documentation and best practices.
---

# metamask-design-system

MetaMask's official design system for React web apps. Uses Tailwind CSS v3 with a custom preset, CSS custom properties for design tokens (light/dark themes), and component-first architecture with Box/Text primitives.

## Your flow

1. Create the artifact with `createArtifact()`, then immediately run the conversion script:
 ```bash
 bash .agents/skills/metamask-design-system/scripts/convert-to-metamask-design-system.sh artifacts/<slug>
 ```
2. Read the relevant documentation below to understand how to use the design system
3. Build, ensure you are compliant with the design system
4. Audit the build, ensure its >90% compliant, if not make fixes and audit again. Repeat until >90% compliant.

## Documentation

### Guides
- [metamask-design-system Guide](references/guides/metamask-design-system-guide.md): Learnings, gotchas, and best practices for using the design system

### Components
<!-- COMPONENTS_START -->
- [Box](references/components/Box.md): Foundational layout primitive. Supports flexbox, spacing (margin/padding 0-12), borders, background colors, and `asChild` for polymorphism via Radix Slot. Use instead of raw `<div>`.
- [Text](references/components/Text.md): Typography primitive. Supports variants (DisplayLg/Md, HeadingLg/Md/Sm, BodyLg/Md/Sm/Xs, PageHeading, SectionHeading, ButtonLabelMd/Lg, AmountDisplayLg), colors, font weights, font families (Default/Accent/Hero), text alignment, transforms, overflow wrap, and ellipsis. Use instead of raw `<p>/<span>/<h1>`.
- [Icon](references/components/Icon.md): SVG icon component with 250+ icons (IconName enum). Sizes: Xs(12px), Sm(16px), Md(20px), Lg(24px), Xl(32px). Colors use IconColor enum mapped to design tokens.
- [Button](references/components/Button.md): Multi-variant button. Variants: Primary, Secondary, Tertiary. Sizes: Sm(32px), Md(40px), Lg(48px). Supports loading state, icons, disabled state.
- [ButtonBase](references/components/ButtonBase.md): Base button component used by Button variants. Same sizes as Button.
- [ButtonIcon](references/components/ButtonIcon.md): Icon-only button. Variants: Default, Filled, Floating. Sizes: Sm(24px), Md(32px), Lg(40px).
- [ButtonHero](references/components/ButtonHero.md): Hero-style button with accent font. Sizes: Sm, Md, Lg.
- [ButtonFilter](references/components/ButtonFilter.md): Filter/chip button for toggling filter states.
- [TextButton](references/components/TextButton.md): Inline text link/button. Sizes match text body sizes: BodyLg, BodyMd, BodySm, BodyXs.
- [Input](references/components/Input.md): Text input component with design system styling.
- [Checkbox](references/components/Checkbox.md): Checkbox input component.
- [AvatarBase](references/components/AvatarBase.md): Base avatar with configurable size and shape (circle/square). Sizes: Xs(16px), Sm(24px), Md(32px), Lg(40px), Xl(48px).
- [AvatarAccount](references/components/AvatarAccount.md): Account/address avatar with blockies or jazzicon variants.
- [AvatarFavicon](references/components/AvatarFavicon.md): Favicon/image avatar for dapps.
- [AvatarGroup](references/components/AvatarGroup.md): Groups multiple avatars with overflow count.
- [AvatarIcon](references/components/AvatarIcon.md): Icon-based avatar with severity colors (Neutral, Info, Success, Error, Warning).
- [AvatarNetwork](references/components/AvatarNetwork.md): Network logo avatar.
- [AvatarToken](references/components/AvatarToken.md): Token logo avatar.
- [BadgeCount](references/components/BadgeCount.md): Numeric badge (notification count). Sizes: Md(14px), Lg(20px). Shows count or "max+" when exceeding max (default 99). Red background with white text.
- [BadgeIcon](references/components/BadgeIcon.md): Icon-based badge.
- [BadgeNetwork](references/components/BadgeNetwork.md): Network badge for overlaying on avatars.
- [BadgeStatus](references/components/BadgeStatus.md): Status indicator badge. Statuses: Active, Inactive, Disconnected, New, Attention. Sizes: Md (8px), Lg (10px). Supports optional border.
- [BadgeWrapper](references/components/BadgeWrapper.md): Wraps a component and positions a badge relative to it. Configurable anchor shape and position.
- [BannerBase](references/components/BannerBase.md): Base banner/notification component. Supports title, description, children, startAccessory (typically AvatarIcon), actionButton (onClick + label), and close button. Used as foundation for BannerAlert.
- [BannerAlert](references/components/BannerAlert.md): Alert banner with severity levels (Info, Warning, Error, Success).
<!-- COMPONENTS_END -->
