# eslint-config-hunterparcells

My [ESLint](https://eslint.org) flat config for JavaScript, TypeScript and Next.js.

## Requirements

- Node.js 20.19+, 22.13+ or 24+
- ESLint 10
- TypeScript 4.8.4 or newer, below 6.1
- Next.js and `eslint-config-next` 16.4 or newer (Next.js projects only)

## Usage

This config has no formatting rules, so it is meant to be used with [Prettier](https://prettier.io). The examples below run Prettier through ESLint with `eslint-plugin-prettier`, which also turns off rules that conflict with it. Set your formatting options in your project's `.prettierrc`, not in the ESLint config.

### JavaScript and TypeScript

```sh
npm install -D eslint eslint-config-hunterparcells prettier eslint-plugin-prettier eslint-config-prettier
```

```js
// eslint.config.mjs
import { defineConfig } from 'eslint/config';
import hunterparcells from 'eslint-config-hunterparcells';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

export default defineConfig([hunterparcells, eslintPluginPrettierRecommended]);
```

### Next.js

```sh
npm install -D eslint eslint-config-next eslint-config-hunterparcells prettier eslint-plugin-prettier eslint-config-prettier
```

```js
// eslint.config.mjs
import { defineConfig } from 'eslint/config';
import hunterparcells from 'eslint-config-hunterparcells/next';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

export default defineConfig([hunterparcells, eslintPluginPrettierRecommended]);
```

### Overriding rules

```js
// eslint.config.mjs
import { defineConfig } from 'eslint/config';
import hunterparcells from 'eslint-config-hunterparcells';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

export default defineConfig([
  hunterparcells,
  eslintPluginPrettierRecommended,
  {
    rules: {
      'no-console': 'off'
    }
  }
]);
```

## License

[MIT](LICENSE)
