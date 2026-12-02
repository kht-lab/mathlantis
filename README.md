# Mathlantis

中學數學練習遊戲：學生喺海上島嶼之間航行，答選擇題，攞星、金幣同 Level。

- 前端：呢個 repo，用 GitHub Pages 放上網（https://kht-lab.github.io/mathlantis/）。
- 後端：Google Apps Script + Google Sheet（學生資料只會喺 Sheet 入面）。

## 私隱規則

呢個 repo 係公開嘅，只可以放程式、出題程式同圖片。
**永遠唔好放學生資料**：名、email、班別、分數、Sheet 匯出檔，或者有呢啲資料嘅截圖，都唔可以。

## 資料夾

| 位置 | 做咩 |
|---|---|
| `index.html` | 學生開嘅網址：登入畫面，之後載入 app |
| `app/app.js` | 登入、畫布縮放、載入 Shell 同海 |
| `app/config.js` | 公開設定：後端網址、Client ID、有邊幾個海 |
| `app/shell.html` | 頂部 bar、Home、Ranks、Shop、Progress、Settings |
| `app/pics/` | 圖片（logo、Finn、地圖、頭像、名牌框） |
| `seas/` | 每個海一個檔案（`harbour.html` 係 Home 用嘅空白頁） |
| `next/` | 測試版：新改動先放呢度（/mathlantis/next/），批咗先抄去正式版 |
| `backend/` | Apps Script 後端（`Code.gs`）同老師版面（`teacher.html`）嘅副本 |
| `sw.js`、`manifest.webmanifest`、`icons/` | iPad 主畫面 app 用；每次更新正式版要改 `sw.js` 入面嘅 `VERSION` |

## 更新後端（Apps Script）

1. 打開 Apps Script，將 `backend/Code.gs`（同 `backend/teacher.html`）成份貼入去。
2. 「部署 → 管理部署」，兩個部署都揀「新版本」。網址唔會變。

## 舊版

舊 Apps Script 版嘅檔案已經由 repo 拎走，喺 git 歷史入面搵得返（2026-12-02 之前嘅 commit 有 `legacy/` 資料夾）。
