#!/bin/bash
if [ -z "$1" ]; then
  echo "Usage: bash .agents/skills/create-a-design-system/scripts/create-component-tasks.sh <skill-name>"
  echo ""
  echo "  <skill-name>  The design system skill name (e.g. visa-design-system)"
  echo ""
  echo "Reads components from .agents/skills/<skill-name>/SKILL.md (between COMPONENTS_START/END markers)"
  echo "and generates task plan files in .local/tasks/ for each component."
  echo ""
  echo "Also pre-creates empty doc files in references/components/ and updates SKILL.md links."
  exit 1
fi

SKILL_NAME="$1"
SKILL_MD=".agents/skills/${SKILL_NAME}/SKILL.md"
PLANS_DIR=".agents/skills/create-a-design-system/plans"
OUTPUT_DIR=".local/tasks"
COMPONENTS_DIR=".agents/skills/${SKILL_NAME}/references/components"

if [ ! -f "$SKILL_MD" ]; then
  echo "Error: Skill SKILL.md not found at $SKILL_MD"
  exit 1
fi

mkdir -p "$OUTPUT_DIR"
mkdir -p "$COMPONENTS_DIR"

COMPONENTS=()

COUNT=0
IN_COMPONENTS=0
while IFS= read -r LINE; do
  if echo "$LINE" | grep -q "COMPONENTS_START"; then
    IN_COMPONENTS=1
    continue
  fi
  if echo "$LINE" | grep -q "COMPONENTS_END"; then
    IN_COMPONENTS=0
    continue
  fi

  if [ "$IN_COMPONENTS" -eq 1 ]; then
    COMPONENT_NAME=$(echo "$LINE" | sed -n 's/^- \([^:]*\):.*/\1/p' | xargs)

    if [ -z "$COMPONENT_NAME" ]; then
      continue
    fi

    COMPONENTS+=("$COMPONENT_NAME")

    SLUG=$(echo "$COMPONENT_NAME" | tr '[:upper:]' '[:lower:]' | tr ' ' '-')
    TASK_FILE="${OUTPUT_DIR}/component-${SLUG}.md"

    sed "s/<example-component>/${COMPONENT_NAME}/g; s/<example>/${SKILL_NAME}/g" "$PLANS_DIR/add-component.md" > "$TASK_FILE"
    echo "Created task: $TASK_FILE"

    DOC_FILE="${COMPONENTS_DIR}/${COMPONENT_NAME}.md"
    if [ ! -f "$DOC_FILE" ]; then
      echo "# ${COMPONENT_NAME}" > "$DOC_FILE"
      echo "Created doc:  $DOC_FILE"
    fi

    COUNT=$((COUNT + 1))
  fi
done < "$SKILL_MD"

for COMPONENT_NAME in "${COMPONENTS[@]}"; do
  sed -i "s/^- ${COMPONENT_NAME}:/- [${COMPONENT_NAME}](references\/components\/${COMPONENT_NAME}.md):/" "$SKILL_MD"
done
echo "Updated SKILL.md with documentation links"

echo ""
echo "Done. Created $COUNT component task plan(s) and doc file(s) in $OUTPUT_DIR"
echo ""
echo "Next: Use the code execution sandbox to propose the component tasks."
