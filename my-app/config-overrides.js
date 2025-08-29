// config-overrides.js
module.exports = {
  jest: function (config) {
    // Allow Jest to transform @standard-schema (which is ESM)
    config.transformIgnorePatterns = [
      "node_modules/(?!(@standard-schema)/)"
    ];
    return config;
  },
};
