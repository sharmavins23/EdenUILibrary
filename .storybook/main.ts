import type { StorybookConfig } from "@storybook/react-vite";

import path from "node:path";

// ===== Definition ============================================================

/**
 * Configuration for Storybook.
 */
export default {
    framework: "@storybook/react-vite",
    stories: [path.join(process.cwd(), "src/stories/**/*.stories.@(ts|tsx)")],
} as StorybookConfig;
