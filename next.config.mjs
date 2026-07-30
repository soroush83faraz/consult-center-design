/** @type {import('next').NextConfig} */
// خروجی استاتیک برای GitHub Pages. basePath در CI روی «/consult-center-design» ست می‌شود
// و در توسعه‌ی محلی خالی می‌ماند.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
