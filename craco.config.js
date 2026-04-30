
module.exports = {
  devServer: {
    proxy: {
      '/api': {
        target: 'https://mahasetu.corover.ai',
        changeOrigin: true,
      },
    },
  },
  webpack: {
    configure: {
      ignoreWarnings: [
        function ignoreSourcemapsloaderWarnings(warning) {
          return (
            warning.module &&
            warning.module.resource.includes('node_modules') &&
            warning.details &&
            warning.details.includes('source-map-loader')
          );
        },
      ],
    },
  },
};
