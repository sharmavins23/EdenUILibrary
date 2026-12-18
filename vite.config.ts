import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { glob } from "fs/promises";
import { defineConfig, UserConfig } from "vite";

// ===== Definition ============================================================

/**
 * Configuration defined for Vite packaging into `/dist/`.
 */
export default defineConfig(async (): Promise<UserConfig> => {
    // Get all filepaths for code files.
    const codeFilePaths: string[] = await Array.fromAsync(
        glob([
            // Pull all code files.
            "src/**/*.{ts,tsx}",
            // Exclude any Ladle stories.
            "!src/**/*.stories.{ts,tsx}",
        ]),
    );

    const isLadle: boolean = Boolean(process.env.VITE_LADLE_APP_ID);

    return {
        build: {
            lib: { entry: codeFilePaths, formats: ["es"] },
            rolldownOptions: {
                external: ["react", "react-dom", "react/jsx-runtime", "three"],
                output: { preserveModules: true, preserveModulesRoot: "src" },
            },
        },
        plugins: isLadle ? [tailwindcss()] : [react(), tailwindcss()],
        resolve: { tsconfigPaths: true },
    };
});
