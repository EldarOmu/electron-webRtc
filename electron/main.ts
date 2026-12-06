import { app, BrowserWindow, Menu, session } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";

// В ES-модулях нет __dirname, получаем папку файла так.
const here = path.dirname(fileURLToPath(import.meta.url));

if (process.platform === "win32") {
  // Нужен Windows для группировки значка в панели задач.
  app.setAppUserModelId("com.eldaromurzakov.videointerview");
}

function createWindow(): void {
  const win = new BrowserWindow({
    width: 1100,
    height: 760,
    minWidth: 760,
    minHeight: 560,
    title: app.getName(),
    backgroundColor: "#f5f6f8",
    autoHideMenuBar: true,
    webPreferences: {
      // Страница не получает доступа к Node.js: она обычный сайт внутри окна.
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // В заголовке окна всегда название приложения, а не заголовок страницы.
  win.on("page-title-updated", (event) => event.preventDefault());

  // Ссылки не открываем внутри приложения.
  win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  win.webContents.on("will-navigate", (event) => event.preventDefault());

  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) {
    void win.loadURL(devUrl);
  } else {
    void win.loadFile(path.join(here, "..", "dist", "index.html"));
  }
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);

  // Разрешаем только камеру и микрофон, остальное (геолокация, уведомления и т.д.) запрещено.
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
    callback(permission === "media");
  });
  session.defaultSession.setPermissionCheckHandler((_webContents, permission) => permission === "media");

  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
