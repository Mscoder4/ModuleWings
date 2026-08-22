/** @type {import('next').NextConfig} */
const nextConfig = {
    serverExternalPackages: ['puppeteer', 'puppeteer-core', '@sparticuz/chromium'],
    experimental: {
        outputFileTracingIncludes: {
            '/api/**/*': ['./node_modules/@sparticuz/chromium/bin/**/*'],
        },
    },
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
