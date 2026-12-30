export default {
  '.github/workflows/ci.yml': 'prettier --check',
  '{src,tests}/**/*.{ts,tsx}': ['eslint', 'prettier --check'],
  'vite.config.ts': ['eslint', 'prettier --check'],
  '{src,tests}/**/*.{css,json}': 'prettier --check',
  './{package.json,tsconfig.eslint.json,eslint.config.mjs,lint-staged.config.mjs}':
    'prettier --check',
};
