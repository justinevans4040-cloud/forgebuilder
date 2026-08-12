const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("forgefront", {
  companyName: "ForgeFront Systems",
  appId: "subject-app",
  platform: process.platform,
  launchTf: (uri) => ipcRenderer.invoke("forgefront:launch-tf", uri),
  onLabEvidence: (handler) => {
    const listener = (_event, evidence) => handler(evidence);
    ipcRenderer.on("forgefront:lab-evidence", listener);
    return () => ipcRenderer.removeListener("forgefront:lab-evidence", listener);
  },
  readSuiteNotepad: () => ipcRenderer.invoke("forgefront:read-suite-notepad"),
  writeSuiteNotepad: (snap) => ipcRenderer.invoke("forgefront:write-suite-notepad", snap),
});
