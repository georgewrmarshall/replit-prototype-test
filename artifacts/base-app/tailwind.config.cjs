const designSystemPreset = require('@metamask/design-system-tailwind-preset');

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [designSystemPreset],
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/@metamask/design-system-react/dist/**/*.{mjs,cjs}',
  ],
  plugins: [],
};
