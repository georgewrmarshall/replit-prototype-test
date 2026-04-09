# Sample App: Admin Settings Panel

---

Build an admin settings panel using the <example> skill. Frontend only, no backend.

## Steps

1. Read the <example> skill documentation. Create a new react-vite artifact named `<example>-sample-settings`, then run the conversion script:
   ```bash
   bash .agents/skills/<example>/scripts/convert-to-<example>.sh artifacts/<example>-sample-settings
   ```

2. Build the app. Frontend only, no backend.

3. Verify the app compiles without errors:
   ```bash
   pnpm --filter @workspace/<example>-sample-settings run build
   ```
   If the build fails, read the error output, fix it, and rebuild until it passes.

## Checklist

- [ ] App built using only <example> design system components
- [ ] Build passes with no errors
