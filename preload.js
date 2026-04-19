const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  setOpacity:     (val) => ipcRenderer.send('set-opacity', val),
  closeWindow:    ()    => ipcRenderer.send('close-window'),
  minimizeWindow: ()    => ipcRenderer.send('minimize-window'),
});
