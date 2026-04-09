# Add the <example-component> Component to Storybook & Document It

---

## Steps

1. **Research.** Find <example-component> in the installed design system packages (check `node_modules/` for the package, or the source files if extracted). Read the source — props, types, default values, internal dependencies. Identify every visual variant: appearances, sizes, states (disabled, loading, error), and any compound sub-components.

2. **Create the story file** at `artifacts/storybook/src/stories/<example-component>.stories.tsx`:
   - Default story with sensible props
   - One story per major variant (appearance, size, state)
   - Interactive args for all configurable props
   - Group related variants logically (e.g. `<example-component>/Sizes`, `<example-component>/States`)

3. **Verify the story builds.** Run a full Storybook build to catch errors:
   ```bash
   pnpm --filter @workspace/storybook run build-storybook
   ```
   This catches TypeScript errors, missing imports, broken references, and rendering issues. If it fails, read the error output, fix the story file, and run the build again until it passes cleanly.

4. **Write documentation** in `.agents/skills/<example>/references/components/<example-component>.md`:
   - Import statement
   - Props table (name, type, default, description)
   - Basic usage example
   - Variant examples (one per major variant)
   - Related components and any gotchas

5. **Final review.** Verify the story file and the documentation are accurate. All future work depends on this being correct.

## Checklist

- [ ] All props, variants, and states identified
- [ ] Story file created with all variants as individual stories
- [ ] `build-storybook` passes with no errors
- [ ] Documentation written with import, props table, and usage examples
