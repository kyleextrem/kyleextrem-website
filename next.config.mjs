/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/photos",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/work-with-me",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/about",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
