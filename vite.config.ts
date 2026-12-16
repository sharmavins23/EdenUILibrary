import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
    build: {
        lib: { entry: "src/index.ts", fileName: "index", formats: ["es"] },
        rolldownOptions: {
            external: ["react", "react-dom", "react/jsx-runtime"],
        },
    },
    plugins: [react(), tailwindcss()],
});
