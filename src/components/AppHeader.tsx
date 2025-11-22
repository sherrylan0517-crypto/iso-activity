import { Leaf } from 'lucide-react';

interface AppHeaderProps {
  title?: string;
}

const AppHeader = ({ title = 'ISO企業永續共學' }: AppHeaderProps) => {
  return (
    <header className="bg-gradient-to-r from-green-600 to-green-500 shadow-md sticky top-[28px] z-40">
      <div className="px-4 py-3 flex items-center justify-center">
        <Leaf className="w-6 h-6 text-white mr-2" />
        <h1 className="text-lg font-bold text-white">{title}</h1>
      </div>
    </header>
  );
};

export default AppHeader;

