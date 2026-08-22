/** @type {import('next').NextConfig} */
const nextConfig = {
    serverExternalPackages: ['puppeteer', 'puppeteer-core', '@sparticuz/chromium'],
    async redirects() {
        return [
            {
                source: '/',
                destination: '/login',
                permanent: true,
            },
            
        ];
    },
    allowedDevOrigins: ['192.168.1.42'],

};

export default nextConfig;
