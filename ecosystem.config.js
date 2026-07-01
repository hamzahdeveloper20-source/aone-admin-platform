/**
 * PM2 production config — Hostinger VPS
 * Usage: pm2 start ecosystem.config.js
 */
module.exports = {
  apps: [
    {
      name: 'aone-api',
      cwd: './apps/api',
      script: 'dist/index.js',
      instances: 2,
      exec_mode: 'cluster',
      env_production: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
      max_memory_restart: '512M',
      error_file: '/var/log/aone/api-error.log',
      out_file: '/var/log/aone/api-out.log',
      merge_logs: true,
      time: true,
    },
  ],
};
