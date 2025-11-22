import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { ISOStandard } from '../types';

interface StandardsPageProps {
  standards: ISOStandard[];
}

const StandardsPage = ({ standards }: StandardsPageProps) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const sustainabilityStandards = standards.filter(
    (s) => s.category === 'sustainability'
  );
  const socialStandards = standards.filter((s) => s.category === 'social');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const renderStandardCard = (standard: ISOStandard) => {
    const isExpanded = expandedId === standard.id;
    // 黃色卡片：ISO20121, ISO27001, ISO14064-1, ISO14067 (sustainability)
    // 紫色卡片：ISO9001, ISO45001, ISO17025, ISO14001 (social)
    const isYellow = standard.category === 'sustainability';
    
    const cardBg = isYellow ? 'bg-amber-50' : 'bg-purple-50';
    const titleBg = isYellow ? 'bg-amber-200' : 'bg-purple-200';
    const borderColor = isYellow ? 'border-amber-400' : 'border-purple-400';

    return (
      <div
        key={standard.id}
        className={`${cardBg} rounded-lg shadow-md border-2 ${borderColor} mb-4 overflow-hidden`}
      >
        <div
          className="p-4 cursor-pointer"
          onClick={() => toggleExpand(standard.id)}
        >
          {/* 標題膠囊 */}
          <div className={`${titleBg} rounded-lg px-4 py-2 mb-3 inline-block`}>
            <h3 className="text-xl font-bold text-gray-900">
              {standard.number}
            </h3>
          </div>
          
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="text-lg font-bold text-gray-900 mb-1">
                {standard.title}
              </h4>
              <p className="text-base font-medium text-gray-800 leading-relaxed">{standard.description}</p>
            </div>
            <button
              className="ml-3 p-1 hover:bg-black/10 rounded-full transition-colors flex-shrink-0"
              onClick={(e) => {
                e.stopPropagation();
                toggleExpand(standard.id);
              }}
            >
              {isExpanded ? (
                <ChevronUp className="w-5 h-5 text-gray-900" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-900" />
              )}
            </button>
          </div>

          {isExpanded && (
            <div className="mt-4 pt-4 border-t-2 border-gray-300 animate-fade-in">
              <p className="text-base font-bold text-gray-900 mb-3">亮點：</p>
              <ul className="space-y-2">
                {standard.highlights.map((highlight, index) => (
                  <li
                    key={index}
                    className="flex items-start text-gray-800 text-base font-medium leading-relaxed"
                  >
                    <span className="text-gray-900 mr-2 font-bold">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="pb-20 px-4 animate-fade-in bg-gray-50 min-h-screen">
      {/* 中央標題區塊 */}
      <div className="bg-emerald-100 border-2 border-emerald-500 rounded-2xl p-6 mb-6 mt-4">
        <h2 className="text-2xl font-bold text-emerald-900 mb-2 text-center">ISO 認證展示</h2>
        <p className="text-base font-medium text-emerald-900 text-center leading-relaxed">
          探索適合您企業的 ISO 標準，建立永續發展的管理體系
        </p>
      </div>

      {/* 永續相關標準（黃色卡片） */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
          <span className="w-2 h-2 bg-amber-400 border border-amber-500 rounded-full mr-2"></span>
          永續相關標準
        </h3>
        <div>{sustainabilityStandards.map(renderStandardCard)}</div>
      </div>

      {/* 社會責任相關標準（紫色卡片） */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
          <span className="w-2 h-2 bg-purple-400 border border-purple-500 rounded-full mr-2"></span>
          社會責任相關標準
        </h3>
        <div>{socialStandards.map(renderStandardCard)}</div>
      </div>
    </div>
  );
};

export default StandardsPage;
