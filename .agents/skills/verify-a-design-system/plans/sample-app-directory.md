# Sample App: Team Directory

---

Build a team directory using the <example> skill. A searchable employee directory organized by department. Each person has a card with their name, role, avatar, and contact info. Departments are collapsible sections. Frontend only, no backend, use mock data.

## Steps

1. Read the <example> skill documentation. Create a new react-vite artifact named `<example>-sample-directory`, then run the conversion script:
   ```bash
   bash .agents/skills/<example>/scripts/convert-to-<example>.sh artifacts/<example>-sample-directory
   ```

2. Build the app. Frontend only, no backend — use realistic mock data. Use as many design system components as possible: accordion for department sections, avatar and avatar groups on team cards, tooltips on contact info, tags for roles, input for search, cards for each person, badges for status.

3. Verify the app compiles without errors:
   ```bash
   pnpm --filter @workspace/<example>-sample-directory run build
   ```
   If the build fails, read the error output, fix it, and rebuild until it passes.

## Checklist

- [ ] App built using only <example> design system components
- [ ] Build passes with no errors
