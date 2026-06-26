// craco.config.js — sets up the "@/" import alias (maps to ./src)
const path = require("path");

module.exports = {
  webpack: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
};
