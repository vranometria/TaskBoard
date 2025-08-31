import { BrowserWindow, Menu, MenuItem, MenuItemConstructorOptions } from 'electron';

/**
 * メインメニュークラスを生成する
 * @param mainWindow メインウインドウインスタンス
 * @returns メインメニュー
 */
export const createMainMenu = (mainWindow: BrowserWindow): Electron.Menu => {
    // メニューの内容を定義
    const template:(MenuItemConstructorOptions | MenuItem)[]  = [{
        label: 'Help',
            submenu: [
                // 開発ツールを開くメニュー
                { label: 'DevTool', click: () => {mainWindow.webContents.openDevTools();} },
            ]
        }
    ];
    // Menuクラスを定義から生成
    return Menu.buildFromTemplate(template);
}