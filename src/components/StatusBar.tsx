import { Signal, Wifi, Battery } from 'lucide-react';

const StatusBar = () => {
  const currentTime = new Date().toLocaleTimeString('zh-TW', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });

  return (
    <div className="bg-gradient-to-r from-green-600 to-green-500 text-white px-4 py-1.5 flex justify-between items-center text-xs font-semibold sticky top-0 z-50">
      <div className="flex items-center gap-1">
        <span>{currentTime}</span>
      </div>
      <div className="flex items-center gap-1">
        <Signal className="w-3.5 h-3.5" />
        <Wifi className="w-3.5 h-3.5" />
        <Battery className="w-3.5 h-3.5" />
      </div>
    </div>
  );
};

export default StatusBar;

