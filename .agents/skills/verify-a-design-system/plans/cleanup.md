# Consolidate Learnings and Clean Up

---

The user has approved all sample apps. Now consolidate everything learned, update the skill, and clean up.

## Steps

1. **Consolidate the guide.** Read all learnings files in `.agents/skills/<example>/references/guides/` — the existing `<example>-guide.md` and any files matching `<example>-learnings-*.md`. Merge everything into `.agents/skills/<example>/references/guides/<example>-guide.md`, organized by these sections:

   - **Setup & Installation** — how to install packages, pnpm quirks, workspace config
   - **CSS & Theming** — import order, CSS variables, theme tokens, dark mode
   - **Provider Configuration** — required providers, wrapping order, context setup
   - **Common Pitfalls** — things that broke and how to fix them
   - **Component-Specific Tips** — per-component gotchas, prop quirks, styling overrides

   Deduplicate, remove anything redundant, and organize clearly. Delete the individual `<example>-learnings-*.md` files after merging.

2. **Update the base app.** Apply any relevant learnings from the guide to the `base-app` artifact — CSS import ordering, provider wrapping, asset paths, or anything that changed. Verify it still builds:
   ```bash
   pnpm --filter @workspace/base-app run build
   ```

3. **Update the conversion script.** Re-copy the updated base app source into `.agents/skills/<example>/templates/`. Review `.agents/skills/<example>/scripts/convert-to-<example>.sh` and update it if any install steps, file paths, or stripping logic changed based on the learnings. Test by creating a fresh react-vite artifact, running the script, and verifying it builds:
   ```bash
   pnpm --filter @workspace/test-convert run build
   ```
   Delete the test artifact after verifying.

4. **Verify Storybook builds cleanly:**
   ```bash
   pnpm --filter @workspace/storybook run build-storybook
   ```
   If it fails, fix the broken story files and rebuild until it passes.

5. **Remove sample app artifacts.** Delete these five sample app artifacts:
   - `<example>-sample-settings`
   - `<example>-sample-dashboard`
   - `<example>-sample-directory`
   - `<example>-sample-helpdesk`
   - `<example>-sample-wizard`

   Only `base-app` and `storybook` should remain.

## Checklist

- [ ] All learnings consolidated into `<example>-guide.md` with clear sections
- [ ] Individual learnings files deleted
- [ ] Base app updated with learnings and builds cleanly
- [ ] Conversion script updated, tested on a fresh artifact, test artifact deleted
- [ ] `build-storybook` passes with no errors
- [ ] Sample app artifacts removed
