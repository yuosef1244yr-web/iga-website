module.exports = {
  apps: [
    {
      name: 'iga-website',
      script: 'npm',
      args: 'run dev',
      env: {
        NODE_ENV: 'development',
      },
    },
  ],
};
