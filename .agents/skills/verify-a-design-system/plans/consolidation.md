# Review and Fix Sample Apps

---

All 5 sample apps have been built. Your job is to review them with the user, apply fixes based on their feedback, and document what you learned.

## The 5 Sample Apps

- `<example>-sample-settings` — Admin Settings Panel
- `<example>-sample-dashboard` — Client Account Overview
- `<example>-sample-directory` — Team Directory
- `<example>-sample-helpdesk` — Help Desk
- `<example>-sample-wizard` — Onboarding Wizard

## Steps

1. **Present all 5 apps to the user.** Tell the user the 5 sample apps are ready for review and list them by name. Ask the user to look at each app and share any visual issues — wrong colors, broken layouts, missing styles, components that don't look right.

2. **Collect feedback.** Wait for the user to respond with feedback across any or all of the apps.

3. **Apply fixes.** For each issue the user reports:
   - Identify the root cause (wrong import, missing provider, CSS issue, component misuse)
   - Fix it in the affected app(s)
   - If the same issue appears in multiple apps, fix all of them
   - Verify each fix compiles:
     ```bash
     pnpm --filter @workspace/<example>-sample-<app> run build
     ```

4. **Iterate.** After applying fixes, tell the user what you changed and ask them to review again. Repeat steps 2-4 until the user approves all apps.

5. **Write learnings.** Once the user is satisfied, determine the round number by counting existing `<example>-learnings-round-*.md` files, then document everything you learned in `.agents/skills/<example>/references/guides/<example>-learnings-round-N.md` (where N is the next number):
   - What issues were found
   - What the root cause was
   - How they were fixed
   - Any patterns that apply to future apps

## Checklist

- [ ] All 5 apps presented to the user
- [ ] User feedback collected and applied
- [ ] All fixes compile cleanly
- [ ] User has approved all apps
- [ ] Learnings documented
