/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cropped's privacy policy and support page are on bypavlos.com. App Store Connect has these two
  // addresses, so they have to keep working. Temporary (307), so the pages can move back here
  async redirects() {
    return ["privacy", "support"].map((page) => ({
      source: `/cropped/${page}`,
      destination: `https://bypavlos.com/cropped/${page}`,
      permanent: false,
    }));
  },
};

export default nextConfig;
