module.exports = {
  apps: [
    {
      name: "bus-seat-booking-ui",
      script: "npm",
      args: "run dev -- --host",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "development",
      },
      env_production: {
        NODE_ENV: "production",
      }
    }
  ]
};
