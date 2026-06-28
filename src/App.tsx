import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Dashboard from './pages/Dashboard';
import AssetPage from './pages/AssetPage';
import IncomePage from './pages/IncomePage';

export default function App() {
  // สร้าง state เพื่อคอยจำว่าตอนนี้เราอยู่ที่หน้าไหน
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'assets' | 'income'>('dashboard');

  return (
    <AppProvider>
      <div className="min-h-screen pb-20 bg-gray-50">
        {/* ส่วนแสดงเนื้อหาตามหน้าปัจจุบัน */}
        {currentTab === 'dashboard' && <Dashboard />}
        {currentTab === 'assets' && <AssetPage />}
        {currentTab === 'income' && <IncomePage />}
      </div>

      {/* Navigation Bar (แถบเมนูด้านล่าง) */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around p-4 shadow-lg">
        <button 
          onClick={() => setCurrentTab('dashboard')}
          className={`text-sm ${currentTab === 'dashboard' ? 'text-blue-600 font-bold' : 'text-gray-400'}`}
        >
          หน้าหลัก
        </button>
        <button 
          onClick={() => setCurrentTab('assets')}
          className={`text-sm ${currentTab === 'assets' ? 'text-blue-600 font-bold' : 'text-gray-400'}`}
        >
          สินทรัพย์
        </button>
        <button 
          onClick={() => setCurrentTab('income')}
          className={`text-sm ${currentTab === 'income' ? 'text-blue-600 font-bold' : 'text-gray-400'}`}
        >
          รายได้
        </button>
      </nav>
    </AppProvider>
  );
}