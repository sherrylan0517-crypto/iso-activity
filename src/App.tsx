import { useState, useEffect } from 'react';
import StatusBar from './components/StatusBar';
import AppHeader from './components/AppHeader';
import BottomNavigation from './components/BottomNavigation';
import HomePage from './components/HomePage';
import ActivitiesPage from './components/ActivitiesPage';
import StandardsPage from './components/StandardsPage';
import AboutPage from './components/AboutPage';
import ProcessPage from './components/ProcessPage';
import BookingModal from './components/BookingModal';
import LoadingSpinner from './components/LoadingSpinner';
import { isoStandards } from './data/isoStandards';
import { activities } from './data/activities';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  useEffect(() => {
    // 模擬載入時間
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // 平滑滾動到頂部
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage activities={activities} />;
      case 'activities':
        return <ActivitiesPage activities={activities} />;
      case 'standards':
        return <StandardsPage standards={isoStandards} />;
      case 'process':
        return <ProcessPage />;
      case 'about':
        return <AboutPage onBookingClick={() => setIsBookingModalOpen(true)} />;
      default:
        return <HomePage activities={activities} />;
    }
  };

  return (
    <div className="min-h-screen bg-green-100 pb-safe">
      <StatusBar />
      <AppHeader />
      <main className={`max-w-md mx-auto min-h-screen ${
        activeTab === 'process' || activeTab === 'standards' ? 'bg-gray-50' : 'bg-green-100'
      }`}>
        {renderPage()}
      </main>
      <BottomNavigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        onBookingClick={() => setIsBookingModalOpen(true)}
      />
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
      />
    </div>
  );
}

export default App;
