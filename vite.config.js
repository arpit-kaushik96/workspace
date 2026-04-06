import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  base: "./",

  server: {
    port: 5173,
    strictPort: false,
  },

  preview: {
    host: "0.0.0.0",
    port: 3001,
    strictPort: true,

    allowedHosts: ["localhost", ".prod.udacity-student-workspaces.com"],
  },
});
