import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["./src/index.ts", "./src/errors/index.ts", "./src/types/index.ts"],
  dts: true,
  clean: true,
  sourcemap: true,
  minify: false,
  format: ["esm", "cjs"],
  target: "node20",
  platform: "node",
});
