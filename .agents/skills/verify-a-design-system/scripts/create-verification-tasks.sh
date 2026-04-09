#!/bin/bash
if [ -z "$1" ]; then
  echo "Usage: bash .agents/skills/verify-a-design-system/scripts/create-verification-tasks.sh <skill-name>"
  echo ""
  echo "Generates task plans for 5 sample apps, a consolidation task, and a cleanup task."
  exit 1
fi

SKILL_NAME="$1"
PLANS_DIR=".agents/skills/verify-a-design-system/plans"
OUTPUT_DIR=".local/tasks"

mkdir -p "$OUTPUT_DIR"

for PLAN in sample-app-settings sample-app-dashboard sample-app-directory sample-app-helpdesk sample-app-wizard consolidation cleanup; do
  TEMPLATE="$PLANS_DIR/${PLAN}.md"
  OUTPUT_FILE="${OUTPUT_DIR}/${PLAN}.md"

  if [ -f "$TEMPLATE" ]; then
    sed "s/<example>/${SKILL_NAME}/g" "$TEMPLATE" > "$OUTPUT_FILE"
    echo "Created task: $OUTPUT_FILE"
  else
    echo "Warning: Template not found at $TEMPLATE"
  fi
done

echo ""
echo "Done. Created 7 task plan(s) in $OUTPUT_DIR"
echo ""
echo "Next: Use the code execution sandbox to propose the tasks."
