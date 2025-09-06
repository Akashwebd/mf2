const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  devServer: {
    port: 3002,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
  webpack: {
    configure: (config) => {
      config.output.publicPath = "auto";

      config.plugins.push(
        new ModuleFederationPlugin({
          name: "mfe2",
          filename: "remoteEntry.js",
          remotes: {
            shell: "shell@http://localhost:3000/remoteEntry.js",
          },
          exposes: {
            "./App": "./src/App",
          },
          shared: {
            react: { singleton: true, requiredVersion: "^18.2.0" },
            "react-dom": { singleton: true, requiredVersion: "^18.2.0" },
            // "@mui/material": { singleton: true, requiredVersion: "^5.13.5" },
            // "@emotion/react": { singleton: true, requiredVersion: "^11.10.5" },
            // "@emotion/styled": { singleton: true, requiredVersion: "^11.10.5" },
            // "react-router-dom": { singleton: true, requiredVersion: "^6.14.1" },
            // history: { singleton: true, requiredVersion: "^5.3.0" },
            // redux: { singleton: true, requiredVersion: "^4.2.0" },
            // "react-redux": { singleton: true, requiredVersion: "^9.2.0" },
          },
        })
      );
      return config;
    },
  },
};
