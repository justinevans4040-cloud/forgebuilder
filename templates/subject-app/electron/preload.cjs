const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("forgefront", {
  companyName: "ForgeFront Systems",
  appId: "{{APP_ID}}",
  platform: process.platform,
});
