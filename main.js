const { app, BrowserWindow } = require('electron');
const path = require('path');

// 保持对窗口对象的全局引用，否则窗口会被自动关闭
let mainWindow;

function createWindow() {
  // 创建浏览器窗口
  mainWindow = new BrowserWindow({
    width: 1000,  // 窗口宽度
    height: 800,  // 窗口高度
    webPreferences: {
      nodeIntegration: true,  // 允许在页面中使用Node.js
      contextIsolation: false
    }
  });

  // 加载本地HTML文件
  mainWindow.loadFile('lottery.html');

  // 打开开发者工具（调试时用，打包前可注释）
  // mainWindow.webContents.openDevTools();

  // 窗口关闭时触发
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// 当Electron完成初始化并准备创建浏览器窗口时触发
app.on('ready', createWindow);

// 所有窗口关闭时退出应用
app.on('window-all-closed', () => {
  // 在macOS上，应用和菜单栏通常保持活动状态直到用户 Cmd + Q 退出
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // 在macOS上，当点击dock图标且没有其他窗口打开时，重新创建窗口
  if (mainWindow === null) {
    createWindow();
  }
});