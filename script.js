// ISO標準資料
const isoStandards = [
    {
        code: "ISO 20121",
        name: "活動永續性管理系統",
        content: "ISO 20121 是活動永續性管理系統標準，協助組織規劃、實施和改進活動的永續性管理。適用於各種規模的活動，從小型會議到大型國際賽事，都能建立系統化的永續管理流程。",
        highlights: [
            "涵蓋活動生命週期的各個階段",
            "整合環境、社會和經濟三大面向",
            "可應用於任何類型的活動",
            "提供持續改進的框架"
        ],
        scenarios: "適用於活動管理公司、會議中心、展覽主辦單位、體育賽事組織、文化活動策劃等需要舉辦各類活動的企業與組織。"
    },
    {
        code: "ISO 27001",
        name: "資訊安全管理系統",
        content: "ISO 27001 是資訊安全管理系統（ISMS）的國際標準，提供建立、實施、維護和持續改進資訊安全管理系統的框架。幫助組織保護資訊資產，降低資訊安全風險，確保業務連續性。",
        highlights: [
            "全面性的資訊安全風險管理",
            "符合法規與合規要求",
            "保護客戶與組織敏感資料",
            "增強客戶信任與競爭優勢"
        ],
        scenarios: "適用於金融機構、科技公司、醫療機構、政府機關、電信業者、雲端服務提供商等處理大量敏感資訊的組織。"
    },
    {
        code: "ISO 9001",
        name: "品質管理系統",
        content: "ISO 9001 是品質管理系統的國際標準，協助組織建立以客戶為中心的品質管理流程。透過系統化的方法確保產品和服務的一致性，持續改進組織績效，提升客戶滿意度。",
        highlights: [
            "以客戶為中心的品質管理",
            "持續改進的PDCA循環",
            "風險思維與機會管理",
            "提升組織整體績效"
        ],
        scenarios: "適用於製造業、服務業、軟體開發公司、工程顧問公司、物流業等所有需要確保產品或服務品質的組織。"
    },
    {
        code: "ISO 14064-1",
        name: "溫室氣體盤查",
        content: "ISO 14064-1 規範組織層級的溫室氣體排放與移除的量化與報告要求。提供標準化的方法來盤查、監測和報告溫室氣體排放，協助組織建立可靠的碳管理基礎。",
        highlights: [
            "國際認可的溫室氣體盤查標準",
            "完整的排放源識別與量化",
            "建立可信的碳管理數據",
            "支援碳交易與減碳目標設定"
        ],
        scenarios: "適用於需要進行碳盤查的製造業、能源業、運輸業、建築業、零售業等各類組織，特別是參與碳交易或需要符合碳法規的企業。"
    },
    {
        code: "ISO 45001",
        name: "職業安全衛生管理系統",
        content: "ISO 45001 是職業安全衛生管理系統的國際標準，協助組織建立安全健康的工作環境，預防工作場所的傷害與疾病。透過系統化的方法管理職業安全衛生風險，保護員工健康與安全。",
        highlights: [
            "預防工作場所傷害與疾病",
            "符合法規要求與降低風險",
            "提升員工健康與生產力",
            "建立安全文化與責任感"
        ],
        scenarios: "適用於製造業、營建業、物流業、化學工業、礦業、醫療機構等所有有員工的組織，特別是工作環境存在安全風險的產業。"
    },
    {
        code: "ISO 14001",
        name: "環境管理系統",
        content: "ISO 14001 是環境管理系統的國際標準，協助組織建立環境管理框架，識別和控制環境影響，持續改進環境績效。幫助組織在追求經濟目標的同時，負起環境保護的責任。",
        highlights: [
            "系統化的環境影響管理",
            "符合環境法規要求",
            "降低環境風險與成本",
            "提升企業環保形象"
        ],
        scenarios: "適用於製造業、化學工業、能源業、營建業、物流業、服務業等所有對環境有影響的組織，特別是重視永續發展的企業。"
    },
    {
        code: "ISO 14067",
        name: "產品碳足跡",
        content: "ISO 14067 規範產品碳足跡（CFP）的量化與溝通要求，從搖籃到墳墓評估產品生命週期中的溫室氣體排放。提供標準化的方法來計算和報告產品的碳足跡，協助組織進行低碳產品設計與行銷。",
        highlights: [
            "產品生命週期碳足跡評估",
            "支援低碳產品設計與優化",
            "提升產品環保競爭力",
            "滿足客戶與市場需求"
        ],
        scenarios: "適用於製造業、食品業、紡織業、電子業、汽車業、零售業等需要評估產品碳足跡的企業，特別是重視綠色產品與永續供應鏈的組織。"
    },
    {
        code: "ISO 17025",
        name: "測試與校正實驗室能力",
        content: "ISO 17025 是測試與校正實驗室能力的國際標準，規範實驗室必須具備的技術能力和管理系統要求。確保實驗室能夠產生可靠、準確的測試和校正結果，獲得國際認可。",
        highlights: [
            "確保測試與校正結果的可靠性",
            "獲得國際認可與市場信任",
            "提升實驗室技術與管理能力",
            "符合法規與客戶要求"
        ],
        scenarios: "適用於測試實驗室、校正實驗室、檢驗機構、研發中心、品質檢測中心等需要進行測試、校正或檢驗的組織。"
    }
];

// 頁面切換功能
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetPage = item.getAttribute('data-page');

            // 更新導航按鈕狀態
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // 更新頁面顯示
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById(`${targetPage}-page`).classList.add('active');

            // 如果切換到標準頁面，確保內容已載入
            if (targetPage === 'standards') {
                renderStandards();
            }

            // 滾動到頂部
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// 渲染ISO標準卡片
function renderStandards() {
    const container = document.getElementById('standards-container');
    
    // 如果已經渲染過，就不重複渲染
    if (container.children.length > 0) {
        return;
    }

    isoStandards.forEach((standard, index) => {
        const card = document.createElement('div');
        card.className = 'standard-card';
        card.style.animationDelay = `${index * 0.1}s`;

        // 取得標準代碼的數字部分作為圖示
        const codeNumber = standard.code.match(/\d+/)?.[0] || '';

        card.innerHTML = `
            <div class="standard-header">
                <div class="standard-icon">${codeNumber}</div>
                <div class="standard-name">
                    <span class="standard-code">${standard.code}</span>
                    <span class="standard-subtitle">${standard.name}</span>
                </div>
            </div>
            <div class="standard-section">
                <div class="section-title">內容介紹</div>
                <div class="section-content">${standard.content}</div>
            </div>
            <div class="standard-section">
                <div class="section-title">亮點</div>
                <ul class="highlight-list">
                    ${standard.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                </ul>
            </div>
            <div class="standard-section">
                <div class="section-title">適用企業情境</div>
                <div class="section-content">${standard.scenarios}</div>
            </div>
        `;

        container.appendChild(card);
    });
}

// 初始化應用程式
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    
    // 如果當前頁面是標準頁面，立即渲染
    if (document.getElementById('standards-page').classList.contains('active')) {
        renderStandards();
    }
});

