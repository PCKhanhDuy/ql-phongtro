import React from 'react';
import { 
  Home, Building, Users, DollarSign, CheckSquare, 
  UserCheck, Settings, BarChart3, X, FileText, Bell,
  Wrench, Package, TrendingUp, Calendar, FolderOpen,
  ClipboardCheck, MessageSquare, Shield, CreditCard, HelpCircle
} from 'lucide-react';

interface SidebarProps {
  activeMenu: string;
  setActiveMenu: (menu: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeMenu, 
  setActiveMenu, 
  sidebarOpen, 
  setSidebarOpen,
  onLogout
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'properties', label: 'Khu vực & Phòng', icon: Building },
    { id: 'tenants', label: 'Người thuê', icon: Users },
    { id: 'contracts', label: 'Hợp đồng', icon: FileText },
    { id: 'billing', label: 'Thanh toán', icon: DollarSign },
    { id: 'tasks', label: 'Công việc', icon: CheckSquare },
    { id: 'maintenance', label: 'Bảo trì', icon: Wrench },
    { id: 'inventory', label: 'Quản lý Kho', icon: Package },
    { id: 'finance', label: 'Tài chính', icon: CreditCard },
    { id: 'calendar', label: 'Lịch công việc', icon: Calendar },
    { id: 'documents', label: 'Tài liệu', icon: FolderOpen },
    { id: 'inspections', label: 'Kiểm tra', icon: ClipboardCheck },
    { id: 'communications', label: 'Liên lạc', icon: MessageSquare },
    { id: 'security', label: 'An ninh', icon: Shield },
    { id: 'users', label: 'Quản lý User', icon: UserCheck },
    { id: 'reports', label: 'Báo cáo', icon: BarChart3 },
    { id: 'analytics', label: 'Phân tích', icon: TrendingUp },
    { id: 'notifications', label: 'Thông báo', icon: Bell },
    { id: 'settings', label: 'Cài đặt', icon: Settings },
  ];

  const bottomMenuItems = [
    { id: 'profile', label: 'Hồ sơ', icon: Users },
    { id: 'help', label: 'Trợ giúp', icon: HelpCircle },
  ];

  const handleMenuClick = (menuId: string) => {
    setActiveMenu(menuId);
    setSidebarOpen(false);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-gray-200 shadow-lg">
        <div className="flex items-center justify-center h-16 px-4 bg-gradient-to-r from-blue-600 to-blue-700">
          <Building className="w-8 h-8 text-white mr-3" />
          <h1 className="text-xl font-bold text-white">PropertyHub</h1>
        </div>
        
        <nav className="flex-1 px-4 py-6 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center px-4 py-3 mb-2 text-sm font-medium rounded-lg transition-all duration-200 hover:scale-105 ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600 shadow-md'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                {item.label}
              </button>
            );
          })}
          
          {/* Bottom Menu Items */}
          <div className="mt-8 pt-4 border-t border-gray-200">
            {bottomMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleMenuClick(item.id)}
                  className={`w-full flex items-center px-4 py-3 mb-2 text-sm font-medium rounded-lg transition-all duration-200 hover:scale-105 ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600 shadow-md'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                  {item.label}
                </button>
              );
            })}
            
            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="w-full flex items-center px-4 py-3 mb-2 text-sm font-medium rounded-lg text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200"
            >
              <Settings className="w-5 h-5 mr-3" />
              Đăng xuất
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Sidebar */}
      <div className={`lg:hidden fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 shadow-xl transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between h-16 px-4 bg-gradient-to-r from-blue-600 to-blue-700">
          <div className="flex items-center">
            <Building className="w-8 h-8 text-white mr-3" />
            <h1 className="text-xl font-bold text-white">PropertyHub</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-white hover:bg-blue-500 p-2 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="flex-1 px-4 py-6 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center px-4 py-3 mb-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600 shadow-md'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                {item.label}
              </button>
            );
          })}
          
          {/* Bottom Menu Items */}
          <div className="mt-8 pt-4 border-t border-gray-200">
            {bottomMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleMenuClick(item.id)}
                  className={`w-full flex items-center px-4 py-3 mb-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600 shadow-md'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                  {item.label}
                </button>
              );
            })}
            
            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="w-full flex items-center px-4 py-3 mb-2 text-sm font-medium rounded-lg text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200"
            >
              <Settings className="w-5 h-5 mr-3" />
              Đăng xuất
            </button>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;