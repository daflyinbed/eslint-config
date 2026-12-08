# @xwbx/eslint-config

A opinionated ESLint config preset for JavaScript, TypeScript, Vue 2 or Vue 3,
and Prettier.

## Features

- Format with Prettier.
- Designed to work with TypeScript, Vue 2 and 3 out-of-box.
- Support Astro, Svelte, Next.js, JSON(5), YAML, Markdown, ...
- Sort imports, `package.json`, `tsconfig.json`...
- [ESLint Flat config](https://eslint.org/docs/latest/use/configure/configuration-files-new), compose easily!
- Ignores common files like `dist`, `node_modules`, `coverage`, and files in `.gitignore`.
- Reasonable defaults, best practices, only one-line of config
- Reasonable strict, but with better code quality.
- Requires ESLint v9.10.0+

## Install

```bash
npm i -D @xwbx/eslint-config
```

Require Node.js >= 18.18, and ESLint >= 9.5.0.

## Usage

```js
import { xwbx } from "@xwbx/eslint-config";
export default xwbx(
  {
    // TypeScript, Vue, Unocss And Astro are autodetected, you can also explicitly enable them:
    typescript: true,
    vue: true,
    unocss: true,
    astro: true,
    // Svelte and Next.js need to be explicitly enabled
    svelte: true,
    nextjs: true,
    // Disable jsonc yaml and toml support
    jsonc: false,
    yaml: false,
    toml: false,

    // `.eslintignore` is no longer supported in Flat config, use `ignores` instead
    // The `ignores` option in the option (first argument) is specifically treated to always be global ignores
    // And will **extend** the config's default ignores, not override them
    // You can also pass a function to modify the default ignores
    ignores: [
      "**/fixtures",
      // ...globs
    ],
  },
  // From the second arguments they are ESLint Flat Configs
  // you can have multiple configs
  {
    files: ["**/*.ts"],
    rules: {},
  },
);
```

### Unocss

Unocss support is detected automatically by checking if `unocss`or`@unocss/webpack`or`@unocss/nuxt'` is installed in your project. You can also explicitly enable/disable it:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  unocss: true,
});
```

Running `npx eslint` should prompt you to install the required dependencies, otherwise, you can install them manually:

```bash
pnpm i -D @unocss/eslint-plugin
```

### Astro

Astro support is detected automatically by checking if `astro` is installed in your project. You can also explicitly enable/disable it:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  astro: true,
});
```

Running `npx eslint` should prompt you to install the required dependencies, otherwise, you can install them manually:

```bash
pnpm i -D astro-eslint-parser eslint-plugin-astro prettier-plugin-astro
```

### Angular

To enable Angular support, you need to explicitly turn it on:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  angular: true,
});
```

Running `npx eslint` should prompt you to install the required dependencies, otherwise, you can install them manually:

```bash
pnpm i -D @angular-eslint/eslint-plugin @angular-eslint/eslint-plugin-template @angular-eslint/template-parser
```

#### Anti-Slop

> [!WARNING]
> Experimental: the enabled rule set is maintained in-house and may change in any release without following semver.

To guard against low-value code patterns commonly introduced by AI agents, you can explicitly turn on the anti-slop rules:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  antislop: true,
});
```

This enables [`eslint-plugin-slop`](https://github.com/antfu/eslint-plugin-slop) and a curated, in-house maintained subset of [`eslint-plugin-sonarjs`](https://github.com/SonarSource/SonarJS) rules focusing on redundant and duplicated code. It also disallows explicit `any` when TypeScript is enabled (inspired by [this writeup on keeping AI-authored code clean](https://zenn.dev/singularity/articles/clean-code-ci-for-ai-era)).

You can toggle each plugin and pass options to `eslint-plugin-slop`:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  antislop: {
    sonarjs: false,
    // an object enables `eslint-plugin-slop` and is forwarded to it
    // via `settings.slop`, for example to only inspect recently changed code
    slop: {
      inspection: { mode: "recent-changes", tracebackCommits: 5 },
    },
  },
});
```

Running `npx eslint` should prompt you to install the required dependencies, otherwise, you can install them manually:

```bash
npm i -D eslint-plugin-slop eslint-plugin-sonarjs
```

Since linters only see one file at a time, we recommend pairing this option with [`jscpd`](https://github.com/kucherenko/jscpd) to detect copy-paste duplication across files, and [`knip`](https://knip.dev) to find unused files, dependencies, and exports.

### Svelte

To enable Svelte support, you need to explicitly turn it on:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  svelte: true,
});
```

Running `npx eslint` should prompt you to install the required dependencies, otherwise, you can install them manually:

```bash
pnpm i -D eslint-plugin-svelte
```

If you also want formatting support for `.svelte` files, enable `formatters.svelte`:

```js
export default xwbx({
  svelte: true,
  formatters: {
    svelte: true,
  },
});
```

This requires installing `prettier-plugin-svelte`:

- Svelte 5: `prettier-plugin-svelte` v4
- Svelte 3/4: `prettier-plugin-svelte` v3

```bash
pnpm i -D prettier-plugin-svelte
```

### Next.js

To enable Next.js support, you need to explicitly turn it on:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  nextjs: true,
});
```

Running `npx eslint` should prompt you to install the required dependencies, otherwise, you can install them manually:

```bash
pnpm i -D @next/eslint-plugin-next
```

### Prettier

Default option is

```js
const prettierOptions = {
  tabWidth: 2,
  useTabs: false,
  trailingComma: "all",
  singleQuote: false,
  semi: true,
  endOfLine: "lf",
};
```

Override by formatters.prettierOptions

```js
// eslint.config.js
export default xwbx({
  formatters: {
    prettierOptions: {
      semi: false,
    },
  },
});
```

### `perfectionist` (sorting)

This plugin [`eslint-plugin-perfectionist`](https://github.com/azat-io/eslint-plugin-perfectionist) allows you to sort object keys, imports, etc, with auto-fix.

The plugin is installed, but only `perfectionist/sort-imports`, `perfectionist/sort-exports`, `perfectionist/sort-named-exports` and `perfectionist/sort-named-imports` are enabled by default. You can disable/modify default behavior using `perfectionist` option.

It's recommended to opt-in on each file individually using [configuration comments](https://eslint.org/docs/latest/use/configure/rules#using-configuration-comments-1).

```js
/* eslint perfectionist/sort-exports: "error" */
export * from "./astro";
export * from "./command";
export * from "./comments";
```

### `command`

Powered by [`eslint-plugin-command`](https://github.com/antfu/eslint-plugin-command). It is not a typical rule for linting, but an on-demand micro-codemod tool that triggers by specific comments.

For a few triggers, for example:

- `/// to-function` - converts an arrow function to a normal function
- `/// to-arrow` - converts a normal function to an arrow function
- `/// to-for-each` - converts a for-in/for-of loop to `.forEach()`
- `/// to-for-of` - converts a `.forEach()` to a for-of loop
- `/// keep-sorted` - sorts an object/array/interface
- ... etc. - refer to the [documentation](https://github.com/antfu/eslint-plugin-command#built-in-commands)

You can add the trigger comment one line above the code you want to transform, for example (note the triple slash):

<!-- eslint-skip -->

```ts
/// to-function
const foo = async (msg: string): void => {
  console.log(msg)
}
```

Will be transformed to this when you hit save with your editor or run `eslint . --fix`:

```ts
async function foo(msg: string): void {
  console.log(msg);
}
```

The command comments are usually one-off and will be removed along with the transformation.

### Plugins Renaming

Since flat config requires us to explicitly provide the plugin names (instead of the mandatory convention from npm package name), we renamed some plugins to make the overall scope more consistent and easier to write.

| New Prefix | Original Prefix        | Source Plugin                                                                                         |
| ---------- | ---------------------- | ----------------------------------------------------------------------------------------------------- |
| `import/*` | `import-lite/*`        | [eslint-plugin-import-lite](https://github.com/9romise/eslint-plugin-import-lite)                     |
| `node/*`   | `n/*`                  | [eslint-plugin-n](https://github.com/eslint-community/eslint-plugin-n)                                |
| `yaml/*`   | `yml/*`                | [eslint-plugin-yml](https://github.com/ota-meshi/eslint-plugin-yml)                                   |
| `ts/*`     | `@typescript-eslint/*` | [@typescript-eslint/eslint-plugin](https://github.com/typescript-eslint/typescript-eslint)            |
| `style/*`  | `@stylistic/*`         | [@stylistic/eslint-plugin](https://github.com/eslint-stylistic/eslint-stylistic)                      |
| `test/*`   | `vitest/*`             | [@vitest/eslint-plugin](https://github.com/vitest-dev/eslint-plugin-vitest)                           |
| `test/*`   | `no-only-tests/*`      | [eslint-plugin-no-only-tests](https://github.com/levibuzolic/eslint-plugin-no-only-tests)             |
| `next/*`   | `@next/next`           | [@next/eslint-plugin-next](https://github.com/vercel/next.js/tree/canary/packages/eslint-plugin-next) |

When you want to override rules, or disable them inline, you need to update to the new prefix:

```diff
-// eslint-disable-next-line @typescript-eslint/consistent-type-definitions
+// eslint-disable-next-line ts/consistent-type-definitions
type foo = { bar: 2 }
```

### Editor Specific Disables

Auto-fixing for the following rules are disabled when ESLint is running in a code editor:

- [`prefer-const`](https://eslint.org/docs/rules/prefer-const)
- [`unused-imports/no-unused-imports`](https://www.npmjs.com/package/eslint-plugin-unused-imports)
- [`test/no-only-tests`](https://github.com/levibuzolic/eslint-plugin-no-only-tests)
- [`pnpm/json-enforce-catalog`](https://github.com/antfu/pnpm-workspace-utils/tree/main/packages/eslint-plugin-pnpm#rules)
- [`pnpm/json-prefer-workspace-settings`](https://github.com/antfu/pnpm-workspace-utils/tree/main/packages/eslint-plugin-pnpm#rules)
- [`pnpm/json-valid-catalog`](https://github.com/antfu/pnpm-workspace-utils/tree/main/packages/eslint-plugin-pnpm#rules)

Since v0.4.0, they are no longer disabled, but made non-fixable using [this helper](https://github.com/antfu/eslint-flat-config-utils#composerdisablerulesfix).

This is to prevent unused imports from getting removed by the editor during refactoring to get a better developer experience. Those rules will be applied when you run ESLint in the terminal or `lint-staged`. If you don't want this behavior, you can disable them:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  isInEditor: false,
});
```

### Rules Overrides

Certain rules would only be enabled in specific files, for example, `ts/*` rules would only be enabled in `.ts` files and `vue/*` rules would only be enabled in `.vue` files. If you want to override the rules, you need to specify the file extension:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx(
  {
    vue: true,
    typescript: true,
  },
  {
    // Remember to specify the file glob here, otherwise it might cause the vue plugin to handle non-vue files
    files: ["**/*.vue"],
    rules: {
      "vue/operator-linebreak": ["error", "before"],
    },
  },
  {
    // Without `files`, they are general rules for all files (Markdown excluded, see note below)
    rules: {
      "style/semi": ["error", "never"],
    },
  },
);
```

> [!NOTE]
> Rule overrides without an explicit `files` constraint are automatically excluded from Markdown files, via [`composer.setDefaultIgnores`](https://github.com/antfu/eslint-flat-config-utils#composersetdefaultignores). This prevents JS-only rules (e.g. `no-irregular-whitespace`, `perfectionist/sort-imports`) from crashing on `@eslint/markdown`'s `SourceCode`, which doesn't expose JS-specific methods like `getAllComments()`. If you want a rule to apply to Markdown, scope it explicitly with `files: ['**/*.md']`.

We also provided the `overrides` options in each integration to make it easier:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  vue: {
    overrides: {
      "vue/operator-linebreak": ["error", "before"],
    },
  },
  typescript: {
    overrides: {
      "ts/consistent-type-definitions": ["error", "interface"],
    },
    // type aware rules overrides should write here
    overridesTypeAware: {
      "ts/no-unsafe-assignment": ["warn"],
    },
  },
  yaml: {
    overrides: {
      // ...
    },
  },
});
```

### Different Project Types in a Monorepo

`type` is an option for the `xwbx()` factory, rather than a property of an ESLint
flat config or a composer override. To share an application config with library
packages, keep `type: "app"` and add a file-scoped rule override for the libraries:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx(
  { type: "app" },
  {
    files: ["packages/libs/**/*.?([cm])ts", "packages/libs/**/*.?([cm])tsx"],
    rules: {
      "ts/explicit-function-return-type": [
        "error",
        {
          allowExpressions: true,
          allowHigherOrderFunctions: true,
          allowIIFEs: true,
        },
      ],
    },
  },
);
```

This requires explicit function return types in the selected library files while
preserving the application behavior elsewhere. Adjust the library paths to match
your workspace.

### Type Aware Rules

You can optionally enable the [type aware rules](https://typescript-eslint.io/linting/typed-linting/) by passing the options object to the `typescript` config:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  typescript: {
    tsconfigPath: "tsconfig.json",
  },
});
```

Type aware rules apply to TypeScript and TSX files by default, using
`["**/*.?([cm])ts", "**/*.?([cm])tsx"]`. Vue files are excluded by default because
type aware linting can substantially increase lint time. To opt in for Vue files,
enable Vue support and include them in `filesTypeAware` while retaining the
TypeScript and TSX patterns:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  vue: true,
  typescript: {
    tsconfigPath: "tsconfig.json",
    filesTypeAware: ["**/*.?([cm])ts", "**/*.?([cm])tsx", "**/*.vue"],
  },
});
```

### Vue

Vue support is detected automatically by checking if `vue` is installed in your project. You can also explicitly enable/disable it:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  vue: true,
});
```

#### Vue 2

We have limited support for Vue 2 (as it's already [reached EOL](https://v2.vuejs.org/eol/)). If you are still using Vue 2, you can configure it manually by setting `vueVersion` to `2`:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  vue: {
    vueVersion: 2,
  },
});
```

As it's in maintenance mode, we only accept bug fixes for Vue 2. It might also be removed in the future when `eslint-plugin-vue` drops support for Vue 2. We recommend upgrading to Vue 3 if possible.

#### Vue Accessibility

To enable Vue accessibility support, you need to explicitly turn it on:

```js
// eslint.config.js
import xwbx from "@xwbx/eslint-config";

export default xwbx({
  vue: {
    a11y: true,
  },
});
```

Running `npx eslint` should prompt you to install the required dependencies, otherwise, you can install them manually:

```bash
npm i -D eslint-plugin-vuejs-accessibility
```

## VSCode

Enable flat config if you are using ESLint < 9.

```jsonc
{
  // Disable the default formatter, use eslint instead
  "prettier.enable": false,
  "eslint.experimental.useFlatConfig": true,
  "eslint.useFlatConfig": true,
  // Auto fix
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "never",
  },
  // Enable eslint for all supported languages
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact",
    "vue",
    "html",
    "markdown",
    "json",
    "jsonc",
    "yaml",
    "toml",
    "xml",
    "svg",
    "gql",
    "graphql",
    "astro",
    "svelte",
    "css",
    "less",
    "scss",
    "pcss",
    "postcss",
  ],
}
```

## Zed

Add the following settings to your `.zed/settings.json`:

```jsonc
{
  "format_on_save": "on",
  // Use ESLint's --fix:
  "code_actions_on_format": {
    "source.fixAll.eslint": true,
  },
  "formatter": [],
  // Enable eslint for all supported languages
  // Defaults only include https://github.com/search?q=repo%3Azed-industries%2Fzed%20eslint_languages&type=code
  "languages": {
    "HTML": {
      "language_servers": ["...", "eslint"],
    },
    "Markdown": {
      "language_servers": ["...", "eslint"],
    },
    "Markdown-Inline": {
      "language_servers": ["...", "eslint"],
    },
    "JSON": {
      "language_servers": ["...", "eslint"],
    },
    "JSONC": {
      "language_servers": ["...", "eslint"],
    },
    "YAML": {
      "language_servers": ["...", "eslint"],
    },
    "CSS": {
      "language_servers": ["...", "eslint"],
    },
    // Add other languages as needed
  },
  "lsp": {
    "eslint": {
      "settings": {
        "workingDirectories": ["./"],

        // Silent the stylistic rules in your IDE, but still auto fix them
        "rulesCustomizations": [
          { "rule": "style/*", "severity": "off", "fixable": true },
          { "rule": "format/*", "severity": "off", "fixable": true },
          { "rule": "*-indent", "severity": "off", "fixable": true },
          { "rule": "*-spacing", "severity": "off", "fixable": true },
          { "rule": "*-spaces", "severity": "off", "fixable": true },
          { "rule": "*-order", "severity": "off", "fixable": true },
          { "rule": "*-dangle", "severity": "off", "fixable": true },
          { "rule": "*-newline", "severity": "off", "fixable": true },
          { "rule": "*quotes", "severity": "off", "fixable": true },
          { "rule": "*semi", "severity": "off", "fixable": true },
        ],
      },
    },
  },
}
```

## Credits

This setup is heavily inspired on a few projects:

- [@antfu/eslint-config](https://github.com/antfu/eslint-config)
- [@sxzz/eslint-config](https://github.com/sxzz/eslint-config)
