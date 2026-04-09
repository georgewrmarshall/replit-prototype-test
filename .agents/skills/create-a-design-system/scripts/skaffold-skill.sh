#!/bin/bash
if [ -z "$1" ]; then
  echo "Usage: bash .agents/skills/create-a-design-system/scripts/skaffold-skill.sh <design-system-name>"
  exit 1
fi

SKILL_NAME="$1"
TEMPLATE_DIR=".agents/skills/create-a-design-system/template"
TARGET_DIR=".agents/skills/${SKILL_NAME}"

if [ ! -d "$TEMPLATE_DIR" ]; then
  echo "Error: Template not found at $TEMPLATE_DIR"
  exit 1
fi

if [ -d "$TARGET_DIR" ]; then
  echo "Error: Skill already exists at $TARGET_DIR"
  exit 1
fi

cp -r "$TEMPLATE_DIR" "$TARGET_DIR"

find "$TARGET_DIR" -type f -exec sed -i "s/<example>/${SKILL_NAME}/g" {} +

find "$TARGET_DIR" -depth -name '*<example>*' | while IFS= read -r f; do
  mv "$f" "$(echo "$f" | sed "s/<example>/${SKILL_NAME}/g")"
done

echo "Created skill at $TARGET_DIR (template preserved)"
