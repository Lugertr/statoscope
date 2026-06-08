module.exports = {
  validate: {
    plugins: ['@statoscope/stats-validator-plugin-webpack'],
    
    reporters: [
      '@statoscope/stats-validator-reporter-console',
      ['@statoscope/stats-validator-reporter-stats-report', { open: true }],
    ],
    
    rules: {
      '@statoscope/stats-validator-plugin-webpack/no-packages-dups': ['error'],
    },
  },
};