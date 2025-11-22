export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  details: string[];
  icon: string;
}

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    title: '辨別企業自身想思哪項ISO和永續議題接軌',
    description: '確認企業想要對接的ISO標準和永續議題',
    details: [
      '評估企業現況與需求',
      '選擇適合的ISO標準',
      '確認永續議題對接方向',
      '建立初步規劃'
    ],
    icon: 'Search'
  },
  {
    id: 2,
    title: '企業自身盤點',
    description: '進行內部資源與現況盤點',
    details: [
      '盤點現有資源',
      '評估內部能力',
      '確認參與人員',
      '準備相關資料'
    ],
    icon: 'ClipboardList'
  },
  {
    id: 3,
    title: '預約預計主辦的時間',
    description: '選擇適合的活動舉辦時間',
    details: [
      '選擇活動日期',
      '確認時段安排',
      '預留準備時間',
      '協調參與人員時間'
    ],
    icon: 'Calendar'
  },
  {
    id: 4,
    title: '確認企業場地、參與員工、呈現方式、時段和時長',
    description: '確認活動的具體執行細節',
    details: [
      '確認活動場地',
      '確定參與員工名單',
      '決定呈現方式',
      '確認時段和時長'
    ],
    icon: 'Settings'
  },
  {
    id: 5,
    title: '活動前一個月會寄書本和教材包',
    description: '提前準備學習材料',
    details: [
      '活動前一個月寄送',
      '包含書本和教材包',
      '為永續須保持書籍完整',
      '勿劃重點，可重複使用'
    ],
    icon: 'BookOpen'
  },
  {
    id: 6,
    title: '協助內部推廣，同時會詢問有要開發外部參與？',
    description: '推廣活動並評估外部參與意願',
    details: [
      '協助內部推廣',
      '評估外部參與需求',
      '規劃後續活動',
      '建立參與網絡'
    ],
    icon: 'Share2'
  },
  {
    id: 7,
    title: '講書會方式',
    description: '採用講書會形式進行共學',
    details: [
      '企業自身員工當分享者',
      '員工每人可分享10分鐘',
      '共學講師主導流程',
      '促進知識交流'
    ],
    icon: 'Users'
  },
  {
    id: 8,
    title: '當天舉辦活動，事後將相關資訊放置官網或行銷DM',
    description: '執行活動並進行後續宣傳',
    details: [
      '活動當天執行',
      '記錄活動內容',
      '整理活動資訊',
      '放置官網或行銷DM'
    ],
    icon: 'Presentation'
  }
];

