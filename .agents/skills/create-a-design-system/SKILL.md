---
name: create-a-design-system
description: Follow this process to create a custom design system for an organization from their code assets. Use this instead of the skill creation tool.
---

# Create a Design System Skill

Turns an attached design system into a fully documented, agent-usable skill with Storybook and a conversion script. After creation, use the `verify-a-design-system` skill to validate and refine.

---

## Phase 1: Setup

1. **Scaffold.** Extract the attached design system, determine a name, and run:
   ```bash
   bash .agents/skills/create-a-design-system/scripts/skaffold-skill.sh <name>
   ```

2. **Install packages** into Storybook so component task agents can use them immediately. See [Package Installation](#package-installation) below for source-specific instructions. If packages are not publicly installable, always copy the `.tgz` files into `.agents/skills/<name>/packages/`.

3. **Configure Storybook.** Import the CSS, set up fonts, configure theme providers, asset paths, or any other setup the design system requires. Verify Storybook starts without errors.

## Phase 2: Research & Build

4. **Catalog every component.** Deep-dive into the design system source. Write every component into `.agents/skills/<name>/SKILL.md` between the `COMPONENTS_START` / `COMPONENTS_END` markers. Keep it brief — deep documentation comes later from component task agents:
   ```
   - ComponentName: Brief description
   ```

5. **Verify completeness.** Double check you found every single component — this is foundational work.

6. **Build the base app & conversion script:**
   - **Base app.** Create a `base-app` react-vite artifact. Install the design system packages, replace all default scaffolding. The homepage should show a spinner from the design system, the Replit logo at `.agents/skills/<name>/packages/Replit-Logo-Primary.svg` (copy it into the app's `public/` folder, render at 300px wide with natural aspect ratio), and the text "Replit agent working". No Tailwind defaults — everything must use the design system. Verify via app testing.
   - **Conversion script.** Copy the base app source into `.agents/skills/<name>/templates/`. Write `.agents/skills/<name>/scripts/convert-to-<name>.sh` that accepts an artifact path, strips the default scaffold (see [What to Strip](#what-to-strip)), replaces it with template files, installs packages, and leaves it runnable. Test on a fresh artifact.
   - **Clean up.** Delete the test artifact. Only `base-app` should remain.

   Write everything you learned to `.agents/skills/<name>/references/guides/<name>-guide.md` — CSS import ordering, provider setup, pnpm quirks, anything non-obvious.

## Phase 3: Propose Component Tasks

7. **Generate component task plans:**
   ```bash
   bash .agents/skills/create-a-design-system/scripts/create-component-tasks.sh <name>
   ```

8. **Propose component tasks** by running this in the code execution sandbox:

   ```javascript
   const fs = require('fs');

   const componentFiles = fs.readdirSync('.local/tasks')
     .filter(f => f.startsWith('component-') && f.endsWith('.md'))
     .sort();

   const componentTasks = componentFiles.map(f => {
     const name = f.replace('component-', '').replace('.md', '')
       .split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
     return {
       id: f.replace('.md', ''),
       title: `Add ${name} component to Storybook & document it`,
       filePath: `.local/tasks/${f}`,
     };
   });

   const created = await bulkCreateProjectTasks({ tasks: componentTasks });
   await proposeProjectTasks({ taskRefs: created.map(t => t.taskRef) });
   ```

After all component tasks are complete, use the `verify-a-design-system` skill to validate the design system with sample apps.

---

## Reference

### Package Installation

Packages could come from any of these sources:
- **Uploaded `.tgz` files** — copy into `.agents/skills/<name>/packages/` then: `pnpm add --filter @workspace/storybook .agents/skills/<name>/packages/*.tgz`
- **Public NPM** — `pnpm add --filter @workspace/storybook @company/design-system`
- **Private NPM registry** (Azure Artifacts, GitHub Packages, etc.) — configure `.npmrc` then install
- **GitHub repo** — install from the repo URL

**pnpm note:** `.tgz` installs may need `overrides` in `pnpm-workspace.yaml` for peer dependencies and `onlyBuiltDependencies` for packages with post-install scripts.

### What to Strip

The conversion script should remove everything the default react-vite scaffold ships with:
- Tailwind CSS (`tailwind.config.ts`, `postcss.config.js`, `@tailwind` directives)
- shadcn/ui and Radix primitives (`components/ui/`, related deps)
- `lib/utils.ts`
- Default `index.css`, `App.tsx`, `App.css`
