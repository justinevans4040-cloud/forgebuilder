const { app, BrowserWindow, ipcMain, shell } = require("electron");
const http = require("http");
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const isDev = !app.isPackaged;
const EVIDENCE_PORT = 17321;
let mainWindow = null;
let evidenceServer = null;

function suiteNotepadPath() {
  return path.join(app.getPath("appData"), "ForgeFront Systems", "suite-notepad.json");
}

function readSuiteNotepadFile() {
  try {
    const raw = fs.readFileSync(suiteNotepadPath(), "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.text === "string") {
      return {
        text: String(parsed.text).slice(0, 24000),
        updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
      };
    }
  } catch {
    /* missing or corrupt */
  }
  return null;
}

function writeSuiteNotepadFile(snap) {
  const dir = path.dirname(suiteNotepadPath());
  fs.mkdirSync(dir, { recursive: true });
  const payload = {
    text: typeof snap?.text === "string" ? snap.text.slice(0, 24000) : "",
    updatedAt: typeof snap?.updatedAt === "number" ? snap.updatedAt : Date.now(),
  };
  fs.writeFileSync(suiteNotepadPath(), `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  return { ok: true };
}

function isTerminalForgeRegistered() {
  if (process.platform !== "win32") {
    try {
      execSync("which terminal-forge || true", { stdio: "pipe" });
    } catch {
      /* ignore */
    }
    try {
      execSync("xdg-mime query default x-scheme-handler/terminalforge", { stdio: "pipe" });
      return true;
    } catch {
      return false;
    }
  }
  try {
    execSync("reg query HKCU\\Software\\Classes\\terminalforge", { stdio: "pipe" });
    return true;
  } catch {
    try {
      execSync("reg query HKCR\\terminalforge", { stdio: "pipe" });
      return true;
    } catch {
      return false;
    }
  }
}

function startEvidenceServer() {
  if (evidenceServer) return;
  evidenceServer = http.createServer((req, res) => {
    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      });
      res.end();
      return;
    }
    if (req.method !== "POST" || req.url !== "/evidence") {
      res.writeHead(404);
      res.end();
      return;
    }
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send("forgefront:lab-evidence", body);
        }
        res.writeHead(200, {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        });
        res.end(JSON.stringify({ ok: true }));
      } catch (err) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: String(err) }));
      }
    });
  });
  evidenceServer.listen(EVIDENCE_PORT, "127.0.0.1");
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 860,
    backgroundColor: "#0B0B0C",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  if (isDev) {
    mainWindow.loadURL("http://127.0.0.1:5173");
  } else {
    mainWindow.loadFile(path.join(__dirname, "..", "dist", "index.html"));
  }
}

ipcMain.handle("forgefront:launch-tf", async (_event, uri) => {
  if (typeof uri !== "string" || !uri.startsWith("terminalforge://")) {
    return { ok: false, message: "Invalid Terminal Forge launch URI." };
  }
  if (!isTerminalForgeRegistered()) {
    return {
      ok: false,
      message:
        "Terminal Forge is not installed (terminalforge:// is not registered). Install Terminal Forge, then try again. This is not a pass.",
    };
  }
  startEvidenceServer();
  await shell.openExternal(uri);
  return {
    ok: true,
    message: "Terminal Forge launched. Complete the lab; evidence returns to this app.",
  };
});

ipcMain.handle("forgefront:read-suite-notepad", async () => readSuiteNotepadFile());
ipcMain.handle("forgefront:write-suite-notepad", async (_event, snap) => writeSuiteNotepadFile(snap));

app.whenReady().then(() => {
  startEvidenceServer();
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (evidenceServer) {
    evidenceServer.close();
    evidenceServer = null;
  }
  if (process.platform !== "darwin") app.quit();
});
