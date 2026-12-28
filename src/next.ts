import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

import base from './index.js';

const config = defineConfig([
  nextVitals,
  base,
  {
    rules: {
      // Next.js exports names like Geist_Mono and unstable_cache
      camelcase: ['error', { properties: 'always', ignoreImports: true }]
    }
  },
  {
    files: ['**/*.{js,jsx,mjs,ts,tsx,mts,cts}'],
    rules: {
      'import/no-cycle': ['error'],
      'jsx-a11y/anchor-is-valid': ['error'],
      'jsx-a11y/click-events-have-key-events': ['error'],
      'jsx-a11y/label-has-associated-control': ['error'],
      'jsx-a11y/no-static-element-interactions': ['error'],
      'react/button-has-type': ['error'],
      'react/jsx-no-useless-fragment': ['error'],
      'react/no-array-index-key': ['warn'],
      'react/no-unstable-nested-components': ['error'],
      'react/self-closing-comp': ['error'],
      // Overlaps with react/no-unstable-nested-components
      'react-hooks/static-components': 'off'
    }
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      // Allows onClick={() => setOpen(true)}
      '@typescript-eslint/no-confusing-void-expression': ['error', { ignoreArrowShorthand: true }],
      // Allows useEffect to return a cleanup function only some of the time
      '@typescript-eslint/consistent-return': 'off'
    }
  }
]);

export default config;
