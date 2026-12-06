/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      // The project was renamed when its anonymized source was published.
      { source: "/work/fincontrol", destination: "/work/credit-operations-platform", permanent: true },
    ];
  },
};

export default nextConfig;
