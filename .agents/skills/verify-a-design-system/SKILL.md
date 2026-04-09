---
name: verify-a-design-system
description: Iteratively validate a design system skill by building sample apps, getting user feedback, and refining the skill. Run after create-a-design-system is complete.
---

# Verify a Design System Skill

Validates a design system skill by building sample apps, collecting user feedback, and baking fixes back into the skill. Run this after `create-a-design-system` and all component tasks are complete.

Each verification round builds 5 sample apps, gets user feedback, fixes issues, and updates the skill. Repeat until the user is satisfied.

---

## Phase 1: Build Sample Apps

1. **Generate sample app task plans:**
   ```bash
   bash .agents/skills/verify-a-design-system/scripts/create-verification-tasks.sh <name>
   ```

2. **Propose tasks** by running this in the code execution sandbox:

   ```javascript
   const sampleApps = ['settings', 'dashboard', 'directory', 'helpdesk', 'wizard'];
   const sampleAppIds = sampleApps.map(app => `sample-app-${app}`);

   const sampleAppTasks = sampleApps.map(app => ({
     id: `sample-app-${app}`,
     title: `Build sample app: ${app}`,
     filePath: `.local/tasks/sample-app-${app}.md`,
   }));

   const consolidationTask = {
     id: 'consolidation',
     title: 'Review and fix sample apps with user feedback',
     filePath: '.local/tasks/consolidation.md',
     dependsOn: sampleAppIds,
   };

   const cleanupTask = {
     id: 'cleanup',
     title: 'Consolidate learnings and clean up',
     filePath: '.local/tasks/cleanup.md',
     dependsOn: ['consolidation'],
   };

   const allTasks = [...sampleAppTasks, consolidationTask, cleanupTask];
   const created = await bulkCreateProjectTasks({ tasks: allTasks });
   await proposeProjectTasks({ taskRefs: created.map(t => t.taskRef) });
   ```

3. **Wait** for all sample app tasks to build, then the consolidation task will begin.

## Phase 2: Consolidation (handled by task agent)

The consolidation task agent will:
- Present all 5 running sample apps to the user
- Ask for visual feedback across all apps
- Apply fixes based on user feedback
- Iterate until the user approves all apps
- Write learnings to `.agents/skills/<name>/references/guides/<name>-learnings-round-N.md`

## Phase 3: Cleanup (handled by task agent)

The cleanup task agent will:
- Merge all learnings into `.agents/skills/<name>/references/guides/<name>-guide.md`
- Update the base app with fixes from this round
- Re-copy base app source into `.agents/skills/<name>/templates/`
- Update and test the conversion script
- Verify Storybook builds cleanly
- Delete all 5 sample app artifacts

## After the Round

Once the cleanup task merges, evaluate the results:
- If the user is satisfied → the skill is finalized
- If more refinement is needed → run another round from Phase 1
