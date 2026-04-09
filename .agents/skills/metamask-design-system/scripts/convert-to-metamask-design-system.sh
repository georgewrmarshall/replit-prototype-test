#!/usr/bin/env bash
set -euo pipefail

ARTIFACT_DIR="${1:?Usage: convert-to-metamask-design-system.sh <artifact-dir>}"
SKILL_DIR=".agents/skills/metamask-design-system"
TEMPLATE_DIR="${SKILL_DIR}/templates"

if [ ! -d "$ARTIFACT_DIR" ]; then
  echo "ERROR: $ARTIFACT_DIR does not exist" >&2
  exit 1
fi

echo "==> Converting $ARTIFACT_DIR to MetaMask Design System..."

echo "==> Removing default scaffold files..."
rm -rf "$ARTIFACT_DIR/src/components/ui/"
rm -f "$ARTIFACT_DIR/src/lib/utils.ts"
rm -f "$ARTIFACT_DIR/src/App.css"

echo "==> Copying MetaMask Design System template files..."
cp "$TEMPLATE_DIR/App.tsx"             "$ARTIFACT_DIR/src/App.tsx"
cp "$TEMPLATE_DIR/main.tsx"            "$ARTIFACT_DIR/src/main.tsx"
cp "$TEMPLATE_DIR/index.css"           "$ARTIFACT_DIR/src/index.css"
cp "$TEMPLATE_DIR/tailwind.config.cjs" "$ARTIFACT_DIR/tailwind.config.cjs"
cp "$TEMPLATE_DIR/postcss.config.cjs"  "$ARTIFACT_DIR/postcss.config.cjs"
cp "$TEMPLATE_DIR/replit-logo.svg"     "$ARTIFACT_DIR/public/replit-logo.svg"

rm -f "$ARTIFACT_DIR/tailwind.config.ts" "$ARTIFACT_DIR/tailwind.config.js"
rm -f "$ARTIFACT_DIR/postcss.config.js" "$ARTIFACT_DIR/postcss.config.ts"

echo "==> Updating vite.config.ts to remove Tailwind v4 plugin..."
if [ -f "$ARTIFACT_DIR/vite.config.ts" ]; then
  sed -i '/import tailwindcss from "@tailwindcss\/vite";/d' "$ARTIFACT_DIR/vite.config.ts"
  sed -i 's/    tailwindcss(),\n//g' "$ARTIFACT_DIR/vite.config.ts"
  sed -i '/^[[:space:]]*tailwindcss(),$/d' "$ARTIFACT_DIR/vite.config.ts"
fi

PACKAGE_NAME=$(node -p "require('./$ARTIFACT_DIR/package.json').name")

echo "==> Installing MetaMask Design System packages..."
pnpm add --filter "$PACKAGE_NAME" \
  @metamask/design-system-react@0.14.0 \
  @metamask/design-system-shared@0.7.0 \
  @metamask/design-tokens@8.3.0 \
  @metamask/design-system-tailwind-preset@0.6.1 \
  @metamask/utils@11.11.0 \
  tailwindcss@3.4.17 \
  postcss@8.4.47 \
  autoprefixer@10.4.20

echo "==> Removing default scaffold packages..."
pnpm remove --filter "$PACKAGE_NAME" \
  @tailwindcss/vite \
  @tailwindcss/typography \
  tw-animate-css \
  lucide-react \
  class-variance-authority \
  clsx \
  tailwind-merge \
  cmdk \
  next-themes \
  vaul \
  embla-carousel-react \
  input-otp \
  react-day-picker \
  react-resizable-panels \
  sonner \
  react-icons \
  recharts \
  @hookform/resolvers \
  react-hook-form \
  @radix-ui/react-accordion \
  @radix-ui/react-alert-dialog \
  @radix-ui/react-aspect-ratio \
  @radix-ui/react-avatar \
  @radix-ui/react-checkbox \
  @radix-ui/react-collapsible \
  @radix-ui/react-context-menu \
  @radix-ui/react-dialog \
  @radix-ui/react-dropdown-menu \
  @radix-ui/react-hover-card \
  @radix-ui/react-label \
  @radix-ui/react-menubar \
  @radix-ui/react-navigation-menu \
  @radix-ui/react-popover \
  @radix-ui/react-progress \
  @radix-ui/react-radio-group \
  @radix-ui/react-scroll-area \
  @radix-ui/react-select \
  @radix-ui/react-separator \
  @radix-ui/react-slider \
  @radix-ui/react-slot \
  @radix-ui/react-switch \
  @radix-ui/react-tabs \
  @radix-ui/react-toast \
  @radix-ui/react-toggle \
  @radix-ui/react-toggle-group \
  @radix-ui/react-tooltip \
  2>/dev/null || true

echo "==> Removing not-found page if it exists..."
rm -f "$ARTIFACT_DIR/src/pages/not-found.tsx"

echo "==> Done! MetaMask Design System is configured in $ARTIFACT_DIR"
