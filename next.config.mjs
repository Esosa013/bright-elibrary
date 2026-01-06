/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config, { isServer }) {
    // --- START OF PDF.JS FIX ---
    // 1. Handle canvas/encoding aliases to prevent Object.defineProperty errors
    config.resolve.alias = {
      ...config.resolve.alias,
      canvas: false,
      encoding: false,
    };

    // 2. Enable experiments needed by modern pdfjs-dist
    config.experiments = {
      ...config.experiments,
      topLevelAwait: true,
      layers: true,
    };
    // --- END OF PDF.JS FIX ---

    // Your existing SVG loader logic
    const fileLoaderRule = config.module.rules.find(
      (rule) => rule.test && rule.test.toString().includes('svg')
    );

    if (fileLoaderRule) {
      config.module.rules.splice(config.module.rules.indexOf(fileLoaderRule), 1);
    }

    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });

    // Your existing image loader logic
    config.module.rules.push({
      test: /\.(png|jpe?g|gif|bmp|webp)$/i,
      use: [
        {
          loader: 'file-loader',
          options: {
            publicPath: '/_next/static/images',
            outputPath: 'static/images',
            name: '[name].[hash].[ext]',
            esModule: false,
          },
        },
      ],
    });

    return config;
  },
};

export default nextConfig;