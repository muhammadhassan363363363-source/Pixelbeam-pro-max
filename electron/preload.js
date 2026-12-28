const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('pixelBeamDesktop', {
  isDesktop: true,
  platform: process.platform,
  backendUrl: 'http://127.0.0.1:8765'
});
