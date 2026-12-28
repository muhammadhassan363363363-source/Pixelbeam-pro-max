const { app, BrowserWindow, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

let mainWindow = null;
let backendProc = null;

function startPythonBackend() {
  const packagedExe = path.join(process.resourcesPath, 'backend', 'pixelbeam_backend.exe');
  const devPy = path.join(__dirname, '..', 'backend', 'openpixel_ai_agent.py');

  if (app.isPackaged && fs.existsSync(packagedExe)) {
    backendProc = spawn(packagedExe, ['--server', '--port', '8765'], {
      windowsHide: true,
      stdio: 'ignore'
    });
  } else if (fs.existsSync(devPy)) {
    const pyCmd = process.platform === 'win32' ? 'python' : 'python3';
    backendProc = spawn(pyCmd, [devPy, '--server', '--port', '8765'], {
      windowsHide: true,
      stdio: 'ignore'
    });
  }
  if (backendProc) {
    backendProc.on('error', () => {});
  }
}

function stopPythonBackend() {
  if (!backendProc) return;
  try {
    if (process.platform === 'win32' && backendProc.pid) {
      spawn('taskkill', ['/pid', String(backendProc.pid), '/f', '/t'], { windowsHide: true });
    } else {
      backendProc.kill('SIGTERM');
    }
  } catch (_) {}
  backendProc = null;
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 680,
    title: 'Pixel Beam Studio',
    backgroundColor: '#070b14',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      webSecurity: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, '..', 'www', 'index.html'));

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => { mainWindow = null; });
}

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_wc, permission, callback) => {
    const allowed = ['media', 'audioCapture', 'fullscreen', 'clipboard-read', 'clipboard-sanitized-write'];
    callback(allowed.includes(permission));
  });
  startPythonBackend();
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('before-quit', stopPythonBackend);
app.on('window-all-closed', () => {
  stopPythonBackend();
  if (process.platform !== 'darwin') app.quit();
});
