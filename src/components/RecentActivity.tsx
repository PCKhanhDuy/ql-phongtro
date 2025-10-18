import React from 'react';
import { User, Home, DollarSign, Wrench } from 'lucide-react';

const RecentActivity: React.FC = () => {
  const activities = [
    {
      type: 'user',
      message: 'Người thuê mới check-in',
      detail: 'Phòng 301A',
      time: '10 phút trước',
      icon: User,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      type: 'payment',
      message: 'Thanh toán thành công',
      detail: '₫2.5M - Phòng 205',
      time: '1 giờ trước',
      icon: DollarSign,
      color: 'bg-green-100 text-green-600'
    },
    {
      type: 'maintenance',
      message: 'Yêu cầu sửa chữa',
      detail: 'Máy lạnh - Phòng 108',
      time: '3 giờ trước',
      icon: Wrench,
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      type: 'room',
      message: 'Phòng được dọn dẹp',
      detail: 'Phòng 402 sẵn sàng',
      time: '5 giờ trước',
      icon: Home,
      color: 'bg-purple-100 text-purple-600'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Hoạt động gần đây
      </h3>
      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = activity.icon;
          return (
            <div key={index} className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded-lg transition-colors">
              <div className={`w-10 h-10 rounded-full ${activity.color} flex items-center justify-center flex-shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {activity.message}
                </p>
                <p className="text-xs text-gray-500">{activity.detail}</p>
              </div>
              <div className="text-xs text-gray-400 whitespace-nowrap">
                {activity.time}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentActivity;