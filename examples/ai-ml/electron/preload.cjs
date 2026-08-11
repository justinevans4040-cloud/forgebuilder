const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("forgefront", {
  companyName: "ForgeFront Systems",
  appId: "ai-ml",
  platform: process.platform,
});
