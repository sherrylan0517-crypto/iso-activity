import { Coffee, Users, Heart, BookOpen, Target } from 'lucide-react';
import { Activity } from '../types';

interface ActivitiesPageProps {
  activities: Activity[];
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Coffee,
  Users,
  Heart,
  BookOpen,
  Target
};

const ActivitiesPage = ({ activities }: ActivitiesPageProps) => {
  return (
    <div className="pb-20 px-4 animate-fade-in">
      <div className="mb-6 pt-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">核心活動</h2>
        <p className="text-sm text-gray-600 mb-4">
          參與我們的共學活動，與其他企業代表一起學習成長
        </p>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => {
          const IconComponent = iconMap[activity.icon] || Coffee;
          const cardBg = index % 2 === 0 ? 'bg-green-100' : 'bg-blue-100';
          const iconBg = index % 2 === 0 
            ? 'bg-gradient-to-br from-green-100 to-green-400' 
            : 'bg-gradient-to-br from-blue-100 to-blue-400';
          return (
            <div
              key={activity.id}
              className={`${cardBg} rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className={`${iconBg} rounded-xl p-3 flex-shrink-0`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {activity.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActivitiesPage;

