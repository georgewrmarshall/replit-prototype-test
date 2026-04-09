# MetaMask Design System Learnings — Round 1

## Review Summary

All 5 sample apps were reviewed visually and approved by the user. All 5 compile cleanly with `pnpm --filter @workspace/metamask-design-system-sample-<app> run build`.

## Apps Reviewed

1. **Dashboard (Client Account Overview):** Sidebar navigation, stat cards, token list, activity feed. Clean layout with consistent styling.
2. **Settings (Admin Settings Panel):** Profile/preferences sections with sidebar navigation. Form elements rendered correctly.
3. **Helpdesk (Support Ticket Management):** Ticket filtering tabs, search, SLA warnings, priority badges. Good information density.
4. **Wizard (Onboarding Wizard):** Multi-step form with progress indicator. Clean centered layout.
5. **Directory (Team Directory):** Department-grouped member cards with search, filters, and online status indicators.

## User Feedback

The user approved all 5 apps with no visual issues reported.

## Build Issues Found and Fixed

### PORT / BASE_PATH environment variable errors (4 apps affected)

**Problem:** The vite.config.ts in Dashboard, Helpdesk, Wizard, and Directory apps threw a hard error when PORT or BASE_PATH environment variables were not set. This caused `vite build` to fail with: `Error: PORT environment variable is required but was not provided.`

**Root cause:** The vite configs used strict validation that threw errors on missing env vars, instead of providing sensible defaults. The Settings app already had the correct pattern with fallback defaults.

**Fix:** Changed all 4 failing vite configs to use fallback defaults matching the Settings app pattern:
- `process.env.PORT || "3000"` instead of throwing on missing PORT
- `process.env.BASE_PATH || "/"` instead of throwing on missing BASE_PATH

**Files changed:**
- `artifacts/metamask-design-system-sample-dashboard/vite.config.ts`
- `artifacts/metamask-design-system-sample-helpdesk/vite.config.ts`
- `artifacts/metamask-design-system-sample-wizard/vite.config.ts`
- `artifacts/metamask-design-system-sample-directory/vite.config.ts`

## Patterns for Future Apps

1. Always use fallback defaults for PORT and BASE_PATH in vite.config.ts — never throw on missing env vars since they are not available during `vite build`.
2. The correct pattern is: `const rawPort = process.env.PORT || "3000"` and `const basePath = process.env.BASE_PATH || "/"`.
3. Sidebar + main content layout pattern works well for admin/management apps (Dashboard, Settings, Helpdesk).
4. Centered card layout works well for focused flows like wizards/onboarding (Wizard).
5. Grid/card layout with filtering works well for directory/catalog views (Directory).
6. The MetaMask design system's color palette renders consistently across all apps.
