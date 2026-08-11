const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("forgefront", {
  companyName: "ForgeFront Systems",
  appId: "smoke-app",
  platform: process.platform,
});
