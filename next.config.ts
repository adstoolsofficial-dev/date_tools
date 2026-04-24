/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // هذا السطر هو الذي سيصنع لك ملف index.html
  images: {
    unoptimized: true, // ضروري لعمل الصور
  }
};

export default nextConfig;