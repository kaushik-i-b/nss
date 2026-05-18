module.exports = {
  apps: [
    {
      name: "nss-site",
      script: "server.js",
      cwd: __dirname,
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        HOSTNAME: "0.0.0.0",
        PORT: process.env.PORT || 3000,
      },
      max_memory_restart: "300M",
      autorestart: true,
    },
  ],
};
