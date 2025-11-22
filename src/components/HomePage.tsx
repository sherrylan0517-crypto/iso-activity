import { Coffee, Users, Heart, BookOpen, Target, Leaf } from 'lucide-react';
import { Activity } from '../types';

interface HomePageProps {
  activities: Activity[];
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Coffee,
  Users,
  Heart,
  BookOpen,
  Target
};

const HomePage = ({ activities }: HomePageProps) => {
  return (
    <div className="pb-20 px-4 animate-fade-in">
      {/* 歡迎區塊 */}
      <div className="text-center py-6 mb-6">
        <div className="bg-gradient-to-br from-green-600 to-green-500 rounded-2xl p-8 mb-4 shadow-lg">
          {/* 葉子圖示 */}
          <div className="flex justify-center items-center mb-4">
            <Leaf className="w-16 h-16 text-white/90" />
          </div>
          
          {/* 主標題：ISO永續企業共學圈 */}
          <div className="flex items-center justify-center gap-3 mb-3">
            <Leaf className="w-8 h-8 text-yellow-200 hidden md:block drop-shadow-md" />
            <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg tracking-wide relative">
              <span className="relative">
                ISO永續企業共學圈
                {/* 黃色底線 */}
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-300 via-yellow-200 to-amber-300 rounded-full opacity-80"></span>
              </span>
            </h1>
            <Leaf className="w-8 h-8 text-yellow-200 hidden md:block drop-shadow-md" />
          </div>
          
          {/* 副標題 */}
          <p className="text-xl md:text-2xl font-normal text-white/80 mt-2">
            企業專屬自己的讀書會
          </p>
        </div>

        {/* 統計卡片 */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-green-100 rounded-xl p-4 shadow-md">
            <div className="text-2xl font-bold text-green-600 mb-1">8</div>
            <div className="text-xs text-gray-700">ISO標準</div>
          </div>
          <div className="bg-blue-100 rounded-xl p-4 shadow-md">
            <div className="text-2xl font-bold text-blue-600 mb-1">100%</div>
            <div className="text-xs text-gray-700">實務導向</div>
          </div>
        </div>
      </div>

      {/* 快速活動預覽 */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-3 px-1">核心活動</h3>
        <div className="space-y-3">
          {activities.slice(0, 3).map((activity, index) => {
            const IconComponent = iconMap[activity.icon] || Coffee;
            const cardBg = index % 2 === 0 ? 'bg-green-100' : 'bg-blue-100';
            const iconBg = index % 2 === 0 ? 'bg-green-400' : 'bg-blue-400';
            return (
              <div
                key={activity.id}
                className={`${cardBg} rounded-xl p-4 shadow-md flex items-start gap-3`}
              >
                <div className={`${iconBg} rounded-lg p-2 flex-shrink-0`}>
                  <IconComponent className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800 mb-1 text-sm">
                    {activity.title}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 功能卡片 */}
      <div className="space-y-3">
        <div className="bg-green-100 rounded-xl p-4 shadow-md">
          <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
            <BookOpen className="w-5 h-5 text-green-600 mr-2" />
            完整介紹
          </h4>
          <p className="text-sm text-gray-700">
            提供各項 ISO 標準的詳細內容介紹、亮點與適用情境
          </p>
        </div>
        <div className="bg-blue-100 rounded-xl p-4 shadow-md">
          <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
            <Target className="w-5 h-5 text-blue-600 mr-2" />
            實務應用
          </h4>
          <p className="text-sm text-gray-700">
            幫助企業了解如何將 ISO 標準應用於實際營運情境
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

