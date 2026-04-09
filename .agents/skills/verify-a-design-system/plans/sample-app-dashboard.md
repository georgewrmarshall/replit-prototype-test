# Sample App: Client Account Overview

---

Build a client account overview page using the <example> skill. Frontend only, no backend, use mock data.

## Steps

1. Read the <example> skill documentation. Create a new react-vite artifact named `<example>-sample-dashboard`, then run the conversion script:
   ```bash
   bash .agents/skills/<example>/scripts/convert-to-<example>.sh artifacts/<example>-sample-dashboard
   ```

2. Build the app. Frontend only, no backend — use realistic mock data.

3. Verify the app compiles without errors:
   ```bash
   pnpm --filter @workspace/<example>-sample-dashboard run build
   ```
   If the build fails, read the error output, fix it, and rebuild until it passes.

## Checklist

- [ ] App built using only <example> design system components
- [ ] Build passes with no errors
