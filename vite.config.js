import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes the built site work from the domain root or from any subfolder on Hostinger
export default defineConfig({
  plugins: [react()],
  base: "./",
});