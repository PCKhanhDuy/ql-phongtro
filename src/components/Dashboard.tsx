import React from 'react';
import { 
  Building, Users, DollarSign, AlertTriangle, 
  TrendingUp, Calendar, CheckCircle2, Clock 
} from 'lucide-react';
import StatsCard from './StatsCard';
import RecentActivity from './RecentActivity';
import QuickActions from './QuickActions';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Tổng phòng',
      value: '248',
      change: '+12%',
      changeType: 'positive' as const,
      icon: Building,
      color: 'blue'
    },
    {
      title: 'Phòng đã thuê',
      value: '192',
      change: '+8%',
      changeType: 'positive' as const,
      icon: Users,
      color: 'green'
    },
    {
      title: 'Doanh thu tháng',
      value: '₫156.8M',
      change: '+15%',
      changeType: 'positive' as const,
      icon: DollarSign,
      color: 'emerald'
    },
    {
      title: 'Cần bảo trì',
      value: '12',
      change: '-3%',
      changeType: 'negative' as const,
      icon: AlertTriangle,
      color: 'amber'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600">
            Tổng quan hệ thống quản lý bất động sản
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <div className="flex items-center text-sm text-gray-500">
            <Calendar className="w-4 h-4 mr-2" />
            Cập nhật: {new Date().toLocaleDateString('vi-VN')}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Area */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Biểu đồ doanh thu
              </h2>
              <div className="flex items-center text-green-600">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="text-sm font-medium">Tăng 15%</span>
              </div>
            </div>
            
            {/* Placeholder Chart */}
            <div className="h-64 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Biểu đồ doanh thu theo tháng</p>
                <p className="text-sm text-gray-500 mt-2">
                  Dữ liệu từ tháng 1/2024 - 12/2024
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <QuickActions />
          <RecentActivity />
        </div>
      </div>

      {/* Latest Tasks */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Công việc gần đây
          </h2>
        </div>
        <div className="divide-y divide-gray-200">
          {[
            {
              title: 'Sửa chữa máy lạnh - Phòng 301A',
              status: 'completed',
              assignee: 'Nguyễn Văn A',
              time: '2 giờ trước'
            },
            {
              title: 'Kiểm tra điện nước - Khu B',
              status: 'in-progress',
              assignee: 'Trần Thị B',
              time: '5 giờ trước'
            },
            {
              title: 'Dọn dẹp phòng trống - Phòng 205',
              status: 'pending',
              assignee: 'Lê Văn C',
              time: '1 ngày trước'
            }
          ].map((task, index) => (
            <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    task.status === 'completed' ? 'bg-green-500' :
                    task.status === 'in-progress' ? 'bg-yellow-500' : 'bg-gray-400'
                  }`}></div>
                  <div>
                    <p className="font-medium text-gray-900">{task.title}</p>
                    <p className="text-sm text-gray-500">
                      Phụ trách: {task.assignee}
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <Clock className="w-3 h-3 mr-1" />
                  {task.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;