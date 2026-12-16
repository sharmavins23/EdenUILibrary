import js from "@eslint/js";
import { Linter } from "eslint";
import prettier from "eslint-config-prettier";
import perfectionist from "eslint-plugin-perfectionist";
import { includeIgnoreFile } from "eslint/config";
import globals from "globals";
import path from "node:path";
import ts, { CompatibleConfigArray } from "typescript-eslint";

// ===== Constant Definitions ==================================================

// Reference to the code package's `.gitignore` file.
const gitignorePath: string = path.resolve(import.meta.dirname, ".gitignore");

/**
 * Options for configuring ESLint.
 */
const eslintOptions: (CompatibleConfigArray | Linter.Config)[] = [
    includeIgnoreFile(gitignorePath),
    js.configs.recommended,
    ...ts.configs.recommended,
    perfectionist.configs["recommended-natural"],
    prettier,
    {
        /**
         * Configure the global variables available to linted files.
         */
        languageOptions: { globals: { ...globals.browser, ...globals.node } },

        /**
         * Configure rule overrides applied to every linted file.
         */
        rules: {
            /**
             * Typescript-eslint strongly recommend that you do not use the
             * no-undef rule on TypeScript projects, as TypeScript already
             * covers it.
             */
            "no-undef": "off",
        },
    },
];

// ===== Helper Functions ======================================================

/**
 * Creates and returns ESLint configurations for the application.
 */
function configureEslint(): (CompatibleConfigArray | Linter.Config)[] {
    return eslintOptions;
}

// ===== Driver Code ===========================================================

export default configureEslint();
