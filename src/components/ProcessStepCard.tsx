import { useState } from 'react';
import { 
  Search, ClipboardList, Calendar, Settings, 
  Presentation, Users, Share2, BookOpen,
  ChevronDown, ChevronUp
} from 'lucide-react';

interface ProcessStepCardProps {
  step: {
    id: number;
    title: string;
    description: string;
    details: string[];
    icon: string;
  };
  isActive: boolean;
  onCardClick: () => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Search,
  ClipboardList,
  Calendar,
  Settings,
  Presentation,
  Users,
  Share2,
  BookOpen
};

const ProcessStepCard = ({ step, isActive, onCardClick }: ProcessStepCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const IconComponent = iconMap[step.icon] || Search;
  
  // 步驟1-4用黃色系，步驟5-8用紫色系
  const isYellowPhase = step.id <= 4;
  const cardBg = isYellowPhase 
    ? 'bg-amber-50' 
    : 'bg-purple-50';
  const iconBg = isYellowPhase
    ? 'bg-amber-200'
    : 'bg-purple-200';
  const numberBg = isYellowPhase
    ? 'bg-amber-200'
    : 'bg-purple-200';
  const borderColor = isYellowPhase
    ? 'border-amber-400'
    : 'border-purple-400';

  const handleClick = () => {
    setIsExpanded(!isExpanded);
    onCardClick();
  };

  return (
    <div className="relative w-full">
      <div
        className={`${cardBg} rounded-lg p-5 shadow-md border-2 ${borderColor} cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl relative min-h-[280px] flex flex-col ${
          isActive ? 'ring-4 ring-amber-400 ring-opacity-50' : ''
        }`}
        style={{ width: '100%', maxWidth: '300px', margin: '0 auto' }}
        onClick={handleClick}
      >
        {/* 頂部：編號和展開按鈕 */}
        <div className="flex items-start justify-between mb-4 flex-shrink-0">
          {/* 步驟編號（左上角） */}
          <div className={`${numberBg} text-gray-900 rounded-full w-10 h-10 flex items-center justify-center font-bold text-base shadow-md flex-shrink-0`}>
            {step.id}
          </div>
          {/* 展開/收合按鈕（右上角） */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className="p-1.5 hover:bg-black/10 rounded-full transition-colors flex-shrink-0"
          >
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-gray-900" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-900" />
            )}
          </button>
        </div>

        {/* 中間：圖示（居中） */}
        <div className="flex justify-center mb-4 flex-shrink-0">
          <div className={`${iconBg} rounded-xl p-4 shadow-md`}>
            <IconComponent className="w-8 h-8 text-gray-900" />
          </div>
        </div>

        {/* 底部：文字內容 */}
        <div className="flex-1 flex flex-col">
          {/* 步驟標題 */}
          <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight break-words">
            {step.title}
          </h3>
          
          {/* 詳細說明 */}
          <p className="text-base font-medium text-gray-800 leading-relaxed break-words mb-3">
            {step.description}
          </p>

          {/* 詳細內容（展開時顯示） */}
          {isExpanded && (
            <div className="mt-auto pt-3 border-t-2 border-gray-300 animate-fade-in">
              <p className="text-base font-bold text-gray-900 mb-2">詳細內容：</p>
              <ul className="space-y-1.5">
                {step.details.map((detail, index) => (
                  <li
                    key={index}
                    className="flex items-start text-gray-800 text-base font-medium leading-relaxed break-words"
                  >
                    <span className={`${isYellowPhase ? 'text-amber-600' : 'text-purple-600'} mr-2 font-bold flex-shrink-0 mt-0.5`}>•</span>
                    <span className="flex-1">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProcessStepCard;
