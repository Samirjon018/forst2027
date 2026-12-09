import { createRequire } from "node:module";
import type { NextConfig } from "next";

const require = createRequire(import.meta.url);

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.glsl": {
        loaders: [require.resolve("raw-loader")],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;