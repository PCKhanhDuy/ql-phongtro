import React from 'react';
import { Plus, UserPlus, FileText, Settings } from 'lucide-react';

const QuickActions: React.FC = () => {
  const actions = [
    {
      title: 'Thêm phòng mới',
      icon: Plus,
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'Thêm người thuê',
      icon: UserPlus,
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'Tạo hóa đơn',
      icon: FileText,
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      title: 'Cài đặt',
      icon: Settings,
      color: 'bg-gray-500 hover:bg-gray-600'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Thao tác nhanh
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              className={`${action.color} text-white p-4 rounded-lg transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg`}
            >
              <Icon className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm font-medium block">{action.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;