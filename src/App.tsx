import React, { useState } from 'react';
import Login from './components/Login';
import Profile from './components/Profile';
import Help from './components/Help';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Properties from './components/Properties';
import Tenants from './components/Tenants';
import Billing from './components/Billing';
import Tasks from './components/Tasks';
import Users from './components/Users';
import Settings from './components/Settings';
import Reports from './components/Reports';
import Contracts from './components/Contracts';
import Notifications from './components/Notifications';
import Maintenance from './components/Maintenance';
import Inventory from './components/Inventory';
import Analytics from './components/Analytics';
import Finance from './components/Finance';
import Calendar from './components/Calendar';
import Documents from './components/Documents';
import Inspections from './components/Inspections';
import Communications from './components/Communications';
import Security from './components/Security';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Set to false to show login
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return <Dashboard />;
      case 'properties':
        return <Properties />;
      case 'tenants':
        return <Tenants />;
      case 'billing':
        return <Billing />;
      case 'tasks':
        return <Tasks />;
      case 'users':
        return <Users />;
      case 'settings':
        return <Settings />;
      case 'reports':
        return <Reports />;
      case 'contracts':
        return <Contracts />;
      case 'notifications':
        return <Notifications />;
      case 'maintenance':
        return <Maintenance />;
      case 'inventory':
        return <Inventory />;
      case 'analytics':
        return <Analytics />;
      case 'finance':
        return <Finance />;
      case 'calendar':
        return <Calendar />;
      case 'documents':
        return <Documents />;
      case 'inspections':
        return <Inspections />;
      case 'communications':
        return <Communications />;
      case 'security':
        return <Security />;
      case 'profile':
        return <Profile />;
      case 'help':
        return <Help />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar 
        activeMenu={activeMenu} 
        setActiveMenu={setActiveMenu}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onLogout={() => setIsLoggedIn(false)}
      />
      
      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        <Header setSidebarOpen={setSidebarOpen} />
        
        <main className="p-4 lg:p-8">
          <div className="animate-fadeIn">
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

export default App;