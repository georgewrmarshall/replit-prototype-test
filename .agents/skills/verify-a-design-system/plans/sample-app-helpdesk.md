# Sample App: Help Desk

---

Build a help desk / support ticket viewer using the <example> skill. A list of support tickets with priority and status badges, tabbed views for open/closed/all, system notices for outages, section notices for SLA warnings, and quick-action popovers. Frontend only, no backend, use mock data.

## Steps

1. Read the <example> skill documentation. Create a new react-vite artifact named `<example>-sample-helpdesk`, then run the conversion script:
   ```bash
   bash .agents/skills/<example>/scripts/convert-to-<example>.sh artifacts/<example>-sample-helpdesk
   ```

2. Build the app. Frontend only, no backend — use realistic mock data. Use as many design system components as possible: tabs for filtering, badges for priority and status, system notice for outage banners, section notice for SLA warnings, dividers between sections, popovers for quick actions, snackbar for action feedback, links, empty state for no results.

3. Verify the app compiles without errors:
   ```bash
   pnpm --filter @workspace/<example>-sample-helpdesk run build
   ```
   If the build fails, read the error output, fix it, and rebuild until it passes.

## Checklist

- [ ] App built using only <example> design system components
- [ ] Build passes with no errors
