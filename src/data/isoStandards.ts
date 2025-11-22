import { ISOStandard } from '../types';

export const isoStandards: ISOStandard[] = [
  // 黃色系卡片（永續相關）
  {
    id: 'iso20121',
    number: 'ISO 20121',
    title: '活動永續性管理',
    description: '可協辦ESG午茶快講或行動挑戰月',
    highlights: [
      '建立活動永續性管理系統',
      '降低活動對環境的影響',
      '提升活動的社會責任',
      '可協辦ESG相關活動'
    ],
    category: 'sustainability'
  },
  {
    id: 'iso27001',
    number: 'ISO 27001',
    title: '資安制度',
    description: '可共學數位治理',
    highlights: [
      '建立資訊安全管理系統',
      '保護企業資訊資產',
      '符合法規要求',
      '提升數位治理能力'
    ],
    category: 'sustainability'
  },
  {
    id: 'iso14064-1',
    number: 'ISO 14064-1',
    title: '碳盤查或減碳計畫',
    description: '建立溫室氣體盤查系統',
    highlights: [
      '量化溫室氣體排放',
      '建立減碳目標',
      '符合國際標準',
      '提升企業永續形象'
    ],
    category: 'sustainability'
  },
  {
    id: 'iso14067',
    number: 'ISO 14067',
    title: '低碳產品或碳標章',
    description: '產品碳足跡管理',
    highlights: [
      '計算產品碳足跡',
      '獲得碳標章認證',
      '提升產品競爭力',
      '滿足綠色採購需求'
    ],
    category: 'sustainability'
  },
  // 紫色系卡片（社會責任相關）
  {
    id: 'iso9001',
    number: 'ISO 9001',
    title: '品質管理系統',
    description: '品質穩定強化客戶信任',
    highlights: [
      '建立品質管理系統',
      '持續改善流程',
      '提升客戶滿意度',
      '強化市場競爭力'
    ],
    category: 'social'
  },
  {
    id: 'iso45001',
    number: 'ISO 45001',
    title: '職業安全衛生管理',
    description: '安全文化推動',
    highlights: [
      '建立職業安全衛生管理系統',
      '降低職災風險',
      '保護員工健康',
      '建立安全文化'
    ],
    category: 'social'
  },
  {
    id: 'iso17025',
    number: 'ISO 17025',
    title: '檢驗能力認證',
    description: '建立ESG數據公信力',
    highlights: [
      '建立檢驗實驗室管理系統',
      '確保檢驗數據準確性',
      '提升數據公信力',
      '符合國際認證標準'
    ],
    category: 'social'
  },
  {
    id: 'iso14001',
    number: 'ISO 14001',
    title: '環境管理系統',
    description: '推動減碳、減廢、綠色採購',
    highlights: [
      '建立環境管理系統',
      '降低環境衝擊',
      '推動綠色採購',
      '提升環境績效'
    ],
    category: 'social'
  }
];

