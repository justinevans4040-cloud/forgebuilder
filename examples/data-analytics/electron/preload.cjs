const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("forgefront", {
  companyName: "ForgeFront Systems",
  appId: "data-analytics",
  platform: process.platform,
  launchTf: (uri) => ipcRenderer.invoke("forgefront:launch-tf", uri),
  onLabEvidence: (handler) => {
    const listener = (_event, evidence) => handler(evidence);
    ipcRenderer.on("forgefront:lab-evidence", listener);
    return () => ipcRenderer.removeListener("forgefront:lab-evidence", listener);
  },
});
