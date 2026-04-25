/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true, // هذا هو السطر الجديد الذي سيحل المشكلة
  images: {
    unoptimized: true,
  }
};

export default nextConfig;