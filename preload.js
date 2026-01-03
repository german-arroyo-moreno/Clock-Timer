const { contextBridge, ipcRenderer } = require('electron');

// Expose secure functions to the renderer process via a context bridge
contextBridge.exposeInMainWorld('electronAPI', {
    /**
     * Minimizes the main window.
     */
    minimizeWindow: () => ipcRenderer.send('minimize-window'),
    /**
     * Maximizes or unmaximizes the main window.
     */
    maximizeWindow: () => ipcRenderer.send('maximize-window'),
    /**
     * Closes the main window.
     */
    closeWindow: () => ipcRenderer.send('close-window')
});
