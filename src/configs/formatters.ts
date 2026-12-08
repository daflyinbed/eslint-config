import {
  GLOB_ASTRO,
  GLOB_ASTRO_TS,
  GLOB_CSS,
  GLOB_GRAPHQL,
  GLOB_HTML,
  GLOB_JSON,
  GLOB_JSON5,
  GLOB_JSONC,
  GLOB_LESS,
  GLOB_MARKDOWN,
  GLOB_POSTCSS,
  GLOB_SCSS,
  GLOB_SRC,
  GLOB_SVELTE,
  GLOB_SVG,
  GLOB_TOML,
  GLOB_VUE,
  GLOB_XML,
  GLOB_YAML,
} from "../globs";
import { pluginFormat, pluginStylistic } from "../plugins";
import { ensurePackages, isPackageInScope, parserPlain } from "../utils";
import type { OptionsFormatters, TypedFlatConfigItem } from "../types";
import type { Options as PrettierOptions } from "prettier";

type PrettierRuleOptions = PrettierOptions & { [key: string]: unknown };
type PrettierRuleOptionsWithParser = PrettierRuleOptions & { parser: string };

function mergePrettierOptions(
  options: PrettierOptions,
  overrides: PrettierRuleOptionsWithParser,
): PrettierRuleOptionsWithParser;
function mergePrettierOptions(
  options: PrettierOptions,
  overrides: PrettierRuleOptionsWithParser,
): PrettierRuleOptionsWithParser {
  return {
    ...options,
    ...overrides,
    plugins: [...(overrides.plugins || []), ...(options.plugins || [])],
  };
}

function buildBaseConfigs(
  prettierOptions: PrettierOptions,
): TypedFlatConfigItem[] {
  return [
    {
      name: "xwbx/formatter/setup",
      plugins: {
        format: pluginFormat,
        style: pluginStylistic,
      },
    },
    {
      files: [GLOB_SRC],
      ignores: [`${GLOB_ASTRO}/**`],
      name: "xwbx/formatter/jslike",
      rules: {
        "format/prettier": [
          "error",
          mergePrettierOptions(prettierOptions, { parser: "babel-ts" }),
        ],
        "style/quotes": [
          "error",
          prettierOptions.singleQuote ? "single" : "double",
          { allowTemplateLiterals: "never", avoidEscape: true },
        ],
      },
    },
    {
      files: [GLOB_VUE],
      ignores: [`${GLOB_ASTRO}/**`],
      languageOptions: {
        parser: parserPlain,
      },
      name: "xwbx/formatter/vue",
      rules: {
        "format/prettier": [
          "error",
          mergePrettierOptions(prettierOptions, { parser: "vue" }),
        ],
        "style/quotes": [
          "error",
          prettierOptions.singleQuote ? "single" : "double",
          { allowTemplateLiterals: "never", avoidEscape: true },
        ],
      },
    },
    {
      files: [GLOB_JSON],
      languageOptions: {
        parser: parserPlain,
      },
      name: "xwbx/formatter/json",
      rules: {
        "format/prettier": [
          "error",
          mergePrettierOptions(prettierOptions, { parser: "json" }),
        ],
      },
    },
    {
      files: [GLOB_JSONC],
      name: "xwbx/formatter/jsonc",
      rules: {
        "format/prettier": [
          "error",
          mergePrettierOptions(prettierOptions, { parser: "jsonc" }),
        ],
      },
    },
    {
      files: [GLOB_JSON5],
      name: "xwbx/formatter/json5",
      rules: {
        "format/prettier": [
          "error",
          mergePrettierOptions(prettierOptions, { parser: "json5" }),
        ],
      },
    },
    {
      files: [GLOB_TOML],
      name: "xwbx/formatter/toml",
      rules: {
        "toml/array-bracket-newline": "error",
        "toml/array-bracket-spacing": "error",
        "toml/array-element-newline": "error",
        "toml/indent": [
          "error",
          prettierOptions.useTabs ? "tab" : prettierOptions.tabWidth,
        ],
        "toml/inline-table-curly-spacing": "error",
        "toml/key-spacing": "error",
        "toml/padding-line-between-pairs": "error",
        "toml/padding-line-between-tables": "error",
        "toml/quoted-keys": "error",
        "toml/spaced-comment": "error",
        "toml/table-bracket-spacing": "error",
      },
    },
  ];
}

function buildCssConfigs(
  prettierOptions: PrettierOptions,
): TypedFlatConfigItem[] {
  return (
    [
      [[GLOB_CSS, GLOB_POSTCSS], "css", "xwbx/formatter/css"],
      [[GLOB_SCSS], "scss", "xwbx/formatter/scss"],
      [[GLOB_LESS], "less", "xwbx/formatter/less"],
    ] as const
  ).map(([files, parser, name]) => ({
    files: [...files],
    languageOptions: {
      parser: parserPlain,
    },
    name,
    rules: {
      "format/prettier": [
        "error",
        mergePrettierOptions(prettierOptions, { parser }),
      ],
    },
  }));
}

function buildHtmlConfig(
  prettierOptions: PrettierOptions,
): TypedFlatConfigItem {
  return {
    files: [GLOB_HTML],
    languageOptions: {
      parser: parserPlain,
    },
    name: "xwbx/formatter/html",
    rules: {
      "format/prettier": [
        "error",
        mergePrettierOptions(prettierOptions, { parser: "html" }),
      ],
    },
  };
}

function buildXmlLikeConfig(
  prettierOptions: PrettierOptions,
  prettierXmlOptions: PrettierOptions,
  files: string[],
  name: string,
): TypedFlatConfigItem {
  return {
    files,
    languageOptions: {
      parser: parserPlain,
    },
    name,
    rules: {
      "format/prettier": [
        "error",
        mergePrettierOptions(
          { ...prettierOptions, ...prettierXmlOptions },
          { parser: "xml", plugins: ["@prettier/plugin-xml"] },
        ),
      ],
    },
  };
}

function buildMarkdownConfigs(
  options: OptionsFormatters,
  prettierOptions: PrettierOptions,
): TypedFlatConfigItem[] {
  const GLOB_SLIDEV = !options.slidev
    ? []
    : options.slidev === true
      ? ["**/slides.md"]
      : options.slidev.files;

  const configs: TypedFlatConfigItem[] = [
    {
      files: [GLOB_MARKDOWN],
      ignores: GLOB_SLIDEV,
      languageOptions: {
        parser: parserPlain,
      },
      name: "xwbx/formatter/markdown",
      rules: {
        "format/prettier": [
          "error",
          mergePrettierOptions(prettierOptions, {
            embeddedLanguageFormatting: "off",
            parser: "markdown",
          }),
        ],
      },
    },
  ];

  if (options.slidev) {
    configs.push({
      files: GLOB_SLIDEV,
      languageOptions: {
        parser: parserPlain,
      },
      name: "xwbx/formatter/slidev",
      rules: {
        "format/prettier": [
          "error",
          mergePrettierOptions(prettierOptions, {
            embeddedLanguageFormatting: "off",
            parser: "slidev",
            plugins: ["prettier-plugin-slidev"],
          }),
        ],
      },
    });
  }

  return configs;
}

function buildAstroConfigs(
  prettierOptions: PrettierOptions,
): TypedFlatConfigItem[] {
  return [
    {
      files: [GLOB_ASTRO],
      languageOptions: {
        parser: parserPlain,
      },
      name: "xwbx/formatter/astro",
      rules: {
        "format/prettier": [
          "error",
          mergePrettierOptions(prettierOptions, {
            parser: "astro",
            plugins: ["prettier-plugin-astro"],
          }),
        ],
      },
    },
    {
      files: [GLOB_ASTRO, GLOB_ASTRO_TS],
      name: "xwbx/formatter/astro/disables",
      rules: {
        "style/arrow-parens": "off",
        "style/block-spacing": "off",
        "style/comma-dangle": "off",
        "style/indent": "off",
        "style/no-multi-spaces": "off",
        "style/quotes": "off",
        "style/semi": "off",
      },
    },
  ];
}

function buildSvelteConfigs(
  prettierOptions: PrettierOptions,
): TypedFlatConfigItem[] {
  return [
    {
      files: [GLOB_SVELTE],
      languageOptions: {
        parser: parserPlain,
      },
      name: "xwbx/formatter/svelte",
      rules: {
        "format/prettier": [
          "error",
          mergePrettierOptions(prettierOptions, {
            parser: "svelte",
            plugins: ["prettier-plugin-svelte"],
          }),
        ],
      },
    },
    {
      files: [GLOB_SVELTE],
      name: "xwbx/formatter/svelte/disables",
      rules: {
        "style/arrow-parens": "off",
        "style/block-spacing": "off",
        "style/comma-dangle": "off",
        "style/indent": "off",
        "style/no-multi-spaces": "off",
        "style/quotes": "off",
        "style/semi": "off",
      },
    },
  ];
}

function buildGraphqlConfig(
  prettierOptions: PrettierOptions,
): TypedFlatConfigItem {
  return {
    files: [GLOB_GRAPHQL],
    languageOptions: {
      parser: parserPlain,
    },
    name: "xwbx/formatter/graphql",
    rules: {
      "format/prettier": [
        "error",
        mergePrettierOptions(prettierOptions, { parser: "graphql" }),
      ],
    },
  };
}

function buildYamlConfig(
  prettierOptions: PrettierOptions,
): TypedFlatConfigItem {
  return {
    files: [GLOB_YAML],
    name: "xwbx/formatter/yaml",
    rules: {
      "format/prettier": [
        "error",
        mergePrettierOptions(prettierOptions, { parser: "yaml" }),
      ],
    },
  };
}

function resolveOptions(options?: OptionsFormatters): {
  options: OptionsFormatters;
  prettierOptions: PrettierOptions;
} {
  const isPrettierPluginXmlInScope = isPackageInScope("@prettier/plugin-xml");
  const defaultOptions: OptionsFormatters = {
    astro: isPackageInScope("prettier-plugin-astro"),
    css: true,
    graphql: true,
    html: true,
    markdown: true,
    slidev: isPackageInScope("@slidev/cli"),
    svelte: isPackageInScope("prettier-plugin-svelte"),
    svg: isPrettierPluginXmlInScope,
    xml: isPrettierPluginXmlInScope,
    yaml: true,
  };
  const basePrettierOptions: PrettierOptions = {
    endOfLine: "lf",
    semi: true,
    singleQuote: false,
    tabWidth: 2,
    trailingComma: "all",
    useTabs: false,
  };

  if (!options)
    return {
      options: { ...defaultOptions },
      prettierOptions: basePrettierOptions,
    };

  return {
    options: { ...defaultOptions, ...options },
    /**
     * Preserve the original resolution: `defaultOptions` is spread into the
     * prettier options here, not `basePrettierOptions`
     */
    prettierOptions: { ...defaultOptions, ...options.prettierOptions },
  };
}

function getPackagesToEnsure(
  options: OptionsFormatters,
): (string | undefined)[] {
  return [
    options.markdown && options.slidev ? "prettier-plugin-slidev" : undefined,
    options.astro ? "prettier-plugin-astro" : undefined,
    options.svelte ? "prettier-plugin-svelte" : undefined,
    options.xml || options.svg ? "@prettier/plugin-xml" : undefined,
  ];
}

export async function formatters(
  options?: OptionsFormatters,
): Promise<TypedFlatConfigItem[]> {
  const resolved = resolveOptions(options);
  const prettierOptions = resolved.prettierOptions;
  const resolvedOptions = resolved.options;

  await ensurePackages(getPackagesToEnsure(resolvedOptions));

  if (resolvedOptions.slidev && resolvedOptions.markdown !== true)
    throw new Error(
      "`slidev` option only works when `markdown` is enabled with `prettier`",
    );

  const prettierXmlOptions: PrettierOptions = {
    xmlQuoteAttributes: "double",
    xmlSelfClosingSpace: true,
    xmlSortAttributesByKey: false,
    xmlWhitespaceSensitivity: "ignore",
  };

  const configs = buildBaseConfigs(prettierOptions);

  if (resolvedOptions.css ?? true)
    configs.push(...buildCssConfigs(prettierOptions));

  if (resolvedOptions.html) configs.push(buildHtmlConfig(prettierOptions));

  if (resolvedOptions.xml) {
    configs.push(
      buildXmlLikeConfig(
        prettierOptions,
        prettierXmlOptions,
        [GLOB_XML],
        "xwbx/formatter/xml",
      ),
    );
  }

  if (resolvedOptions.svg) {
    configs.push(
      buildXmlLikeConfig(
        prettierOptions,
        prettierXmlOptions,
        [GLOB_SVG],
        "xwbx/formatter/svg",
      ),
    );
  }

  if (resolvedOptions.markdown)
    configs.push(...buildMarkdownConfigs(resolvedOptions, prettierOptions));

  if (resolvedOptions.astro)
    configs.push(...buildAstroConfigs(prettierOptions));

  if (resolvedOptions.svelte)
    configs.push(...buildSvelteConfigs(prettierOptions));

  if (resolvedOptions.graphql)
    configs.push(buildGraphqlConfig(prettierOptions));

  if (resolvedOptions.yaml) configs.push(buildYamlConfig(prettierOptions));

  return configs;
}
