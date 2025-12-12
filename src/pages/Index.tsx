import { useState } from 'react';
import { LoginPage } from '@/components/LoginPage';
import { PreferencesPage } from '@/components/PreferencesPage';
import { PracticeDashboard } from '@/components/PracticeDashboard';
import bgImage from '@/assets/bg.jpg';

type Page = 'login' | 'preferences' | 'dashboard';

/**
 * Main Index Page - Handles page navigation between:
 * 1. Login Page
 * 2. Preferences/User Options Page  
 * 3. Practice Dashboard
 * 
 * Navigation function: goToPage(pageNumber)
 * - goToPage(1) → Login
 * - goToPage(2) → Preferences
 * - goToPage(3) → Dashboard
 */
const Index = () => {
  const [currentPage, setCurrentPage] = useState<Page>('login');

  /**
   * Navigate to a specific page
   * @param pageNumber - 1 for login, 2 for preferences, 3 for dashboard
   */
  const goToPage = (pageNumber: 1 | 2 | 3) => {
    const pages: Record<number, Page> = {
      1: 'login',
      2: 'preferences', 
      3: 'dashboard',
    };
    setCurrentPage(pages[pageNumber]);
  };

  const handleLogin = () => goToPage(2);
  const handlePreferencesNext = () => goToPage(3);
  const handleLogout = () => goToPage(1);

  return (
    <div 
      className="min-h-screen bg-background bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay for better readability */}
      <div className="min-h-screen bg-background/70 backdrop-blur-sm">
        {currentPage === 'login' && <LoginPage onLogin={handleLogin} />}
        {currentPage === 'preferences' && <PreferencesPage onNext={handlePreferencesNext} />}
        {currentPage === 'dashboard' && <PracticeDashboard onLogout={handleLogout} />}
      </div>
    </div>
  );
};

export default Index;
