import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["./src/**/*ts"],
  dts: true,
  minify: true,
  clean: true,
  treeshake: true,
  format: {
    esm: {
      target: ["es2015"],
    },
    cjs: {
      target: ["node20"],
    },
  },
});
