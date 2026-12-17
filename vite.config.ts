import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { glob } from "fs/promises";
import { defineConfig, UserConfig } from "vite";

export default defineConfig(async (): Promise<UserConfig> => {
    const codeFilePaths: string[] = await Array.fromAsync(
        glob("src/**/*.{ts,tsx}"),
    );

    return {
        build: {
            lib: { entry: codeFilePaths, formats: ["es"] },
            rolldownOptions: {
                external: ["react", "react-dom", "react/jsx-runtime", "three"],
                output: { preserveModules: true, preserveModulesRoot: "src" },
            },
        },
        plugins: [react(), tailwindcss()],
    };
});
