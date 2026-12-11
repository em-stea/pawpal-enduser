import type {NextConfig} from "next";

import {withTailwindMergeConfig} from "@/shared/lib/tw-merge/helpers";

const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: true,
  experimental: {
    serverActions: {
      bodySizeLimit: "12mb",
    },
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

export default withTailwindMergeConfig(nextConfig);
