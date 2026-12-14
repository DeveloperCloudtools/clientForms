/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
    redirects() {
      return [
        {
          source: '/',
          destination: '/homepage/',
          permanent: true,
        },
        {
          source: '/backoffice',
          destination: '/backoffice/dashboard',
          permanent: true,
        },
      ]
    },
};

export default nextConfig;
