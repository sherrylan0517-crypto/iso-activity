import { Home, BookOpen, Users, Info, Calendar, Workflow } from 'lucide-react';

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onBookingClick: () => void;
}

const BottomNavigation = ({ activeTab, onTabChange, onBookingClick }: BottomNavigationProps) => {
  const navItems = [
    { id: 'home', label: '首頁', icon: Home },
    { id: 'activities', label: '活動', icon: Users },
    { id: 'standards', label: 'ISO標準', icon: BookOpen },
    { id: 'process', label: '流程', icon: Workflow },
    { id: 'about', label: '關於', icon: Info }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 safe-area-bottom">
      <div className="flex justify-around items-center py-2 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center flex-1 py-2 transition-all duration-200 ${
                isActive ? 'text-green-500' : 'text-gray-400'
              }`}
            >
              <Icon
                className={`w-6 h-6 mb-1 transition-transform ${
                  isActive ? 'scale-110' : ''
                }`}
              />
              <span className={`text-xs font-medium ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
        {/* 預約按鈕 - 突出顯示 */}
        <button
          onClick={onBookingClick}
          className="flex flex-col items-center justify-center py-2 px-3 transition-all duration-200 relative"
        >
          <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-full p-2.5 shadow-lg mb-1">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <span className="text-xs font-semibold text-green-600">預約</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNavigation;

