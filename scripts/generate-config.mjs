import { writeFileSync } from "node:fs";

const token = process.env.CESIUM_ION_TOKEN || "";
const config = {
  cesiumIonToken: token
};

writeFileSync(
  "config.js",
  "window.WORLD_SIMULATOR_CONFIG = " + JSON.stringify(config) + ";\n",
  "utf8"
);

console.log(token
  ? "Generated Cesium client configuration."
  : "Generated empty Cesium configuration. Set CESIUM_ION_TOKEN in Netlify to enable the shared globe.");
