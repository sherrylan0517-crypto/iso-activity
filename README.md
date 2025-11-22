# ISO企業永續共學 - 單頁應用程式

這是一個使用 React + TypeScript + Tailwind CSS + Vite 建立的「ISO企業永續共學」活動介紹單頁應用程式。

## 專案特色

- 🎨 現代化的 UI 設計，使用柔和的黃色和紫色配色
- 📱 完全響應式設計，支援手機、平板、電腦
- ⚡ 使用 Vite 快速建置和開發
- 🎭 流暢的動畫效果和互動體驗
- 🎯 TypeScript 提供完整的型別安全

## 技術棧

- **React 18** - UI 框架
- **TypeScript** - 型別安全
- **Tailwind CSS** - 樣式框架
- **Vite** - 建置工具
- **Lucide React** - 圖示庫

## 專案結構

```
├── src/
│   ├── components/          # React 組件
│   │   ├── Header.tsx      # 頂部橫幅
│   │   ├── ActivitySection.tsx  # 核心活動介紹
│   │   ├── ISOCard.tsx     # ISO 認證卡片
│   │   ├── ISOSection.tsx  # ISO 認證展示區
│   │   ├── CTASection.tsx  # 底部 CTA 區塊
│   │   └── LoadingSpinner.tsx  # 載入動畫
│   ├── data/               # 資料檔案
│   │   ├── isoStandards.ts # ISO 標準資料
│   │   └── activities.ts   # 活動資料
│   ├── types/              # TypeScript 型別定義
│   │   └── index.ts
│   ├── App.tsx             # 主應用程式
│   ├── main.tsx            # 應用程式入口
│   └── index.css           # 全域樣式
├── index.html              # HTML 模板
├── package.json            # 專案依賴
├── tsconfig.json           # TypeScript 配置
├── vite.config.ts          # Vite 配置
└── tailwind.config.js      # Tailwind CSS 配置
```

## 安裝與執行

### 1. 安裝依賴

```bash
npm install
```

### 2. 開發模式

```bash
npm run dev
```

應用程式將在 `http://localhost:5173` 啟動

### 3. 建置生產版本

```bash
npm run build
```

建置完成的檔案將在 `dist/` 目錄中

### 4. 預覽生產版本

```bash
npm run preview
```

## 功能說明

### 頁面區塊

1. **頂部橫幅**
   - 顯示活動標題和副標題
   - 使用漸層背景和圖示

2. **核心活動介紹**
   - 展示 5 個主要活動
   - 每個活動都有專屬圖示和說明
   - 響應式卡片佈局

3. **ISO 認證展示**
   - 分為兩類：永續相關（黃色）和社會責任相關（紫色）
   - 每個 ISO 標準都有詳細資訊
   - 點擊卡片可展開查看亮點

4. **底部 CTA**
   - 聯絡資訊和報名按鈕
   - 社群媒體連結（預留）

### 互動功能

- ✅ 卡片 hover 效果（放大和陰影）
- ✅ 點擊 ISO 卡片展開詳細資訊
- ✅ 平滑滾動效果
- ✅ 載入動畫
- ✅ 響應式設計（手機單欄，平板/電腦多欄）

## 自訂配置

### 修改顏色

在 `tailwind.config.js` 中修改：

```javascript
colors: {
  'sustainability-yellow': '#F9E79F',
  'sustainability-purple': '#E8DAEF',
}
```

### 新增 ISO 標準

在 `src/data/isoStandards.ts` 中新增標準：

```typescript
{
  id: 'iso-xxx',
  number: 'ISO XXX',
  title: '標題',
  description: '描述',
  highlights: ['亮點1', '亮點2'],
  category: 'sustainability' | 'social'
}
```

### 新增活動

在 `src/data/activities.ts` 中新增活動：

```typescript
{
  id: 'activity-id',
  title: '活動標題',
  description: '活動描述',
  icon: 'IconName' // 使用 lucide-react 圖示名稱
}
```

## 瀏覽器支援

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

## 授權

MIT License

