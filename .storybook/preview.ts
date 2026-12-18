import type { Preview } from "@storybook/react-vite";

// ===== Definition ============================================================

/**
 * Configure Storybook's Preview window.
 */
const preview: Preview = {
    /**
     * Configure initial defaults for Storybook.
     */
    initialGlobals: { backgrounds: { grid: true, value: "dark" } },
};

export default preview;
