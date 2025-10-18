import React, { useState } from 'react';
import { 
  Shield, Search, Plus, Eye, Camera, Lock,
  AlertTriangle, CheckCircle2, Clock, User,
  Key, Monitor, Smartphone, Wifi, MapPin
} from 'lucide-react';

const Security: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const securityEvents = [
    {
      id: 1,
      type: 'access',
      title: 'Truy cập thành công',
      description: 'Nguyễn Văn Anh vào phòng 301A',
      location: 'Cửa chính - Phòng 301A',
      time: '08:30',
      date: '19/12/2024',
      status: 'normal',
      user: 'Nguyễn Văn Anh',
      method: 'key_card'
    },
    {
      id: 2,
      type: 'alert',
      title: 'Cảnh báo an ninh',
      description: 'Phát hiện chuyển động bất thường',
      location: 'Hành lang tầng 2 - Khu A',
      time: '23:45',
      date: '18/12/2024',
      status: 'warning',
      user: 'Hệ thống',
      method: 'motion_sensor'
    },
    {
      id: 3,
      type: 'maintenance',
      title: 'Bảo trì camera',
      description: 'Camera hành lang tầng 3 cần thay thế',
      location: 'Hành lang tầng 3 - Khu B',
      time: '14:20',
      date: '17/12/2024',
      status: 'pending',
      user: 'Lê Văn Staff',
      method: 'manual_check'
    },
    {
      id: 4,
      type: 'system',
      title: 'Cập nhật hệ thống',
      description: 'Cập nhật firmware cho tất cả thiết bị',
      location: 'Tất cả khu vực',
      time: '02:00',
      date: '16/12/2024',
      status: 'completed',
      user: 'Admin',
      method: 'automatic'
    }
  ];

  const securityDevices = [
    {
      id: 1,
      name: 'Camera hành lang tầng 1',
      type: 'camera',
      location: 'Khu A - Tầng 1',
      status: 'online',
      lastCheck: '19/12/2024 10:30',
      battery: 85
    },
    {
      id: 2,
      name: 'Khóa điện tử phòng 301A',
      type: 'lock',
      location: 'Phòng 301A',
      status: 'online',
      lastCheck: '19/12/2024 08:30',
      battery: 92
    },
    {
      id: 3,
      name: 'Cảm biến chuyển động T2',
      type: 'sensor',
      location: 'Khu B - Tầng 2',
      status: 'offline',
      lastCheck: '17/12/2024 15:20',
      battery: 15
    },
    {
      id: 4,
      name: 'Camera cửa chính',
      type: 'camera',
      location: 'Lối vào chính',
      status: 'online',
      lastCheck: '19/12/2024 11:00',
      battery: 78
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
      case 'completed':
      case 'online':
        return 'bg-green-100 text-green-800';
      case 'warning':
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'alert':
      case 'offline':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'normal': return 'Bình thường';
      case 'warning': return 'Cảnh báo';
      case 'alert': return 'Báo động';
      case 'completed': return 'Hoàn thành';
      case 'pending': return 'Chờ xử lý';
      case 'online': return 'Hoạt động';
      case 'offline': return 'Mất kết nối';
      default: return status;
    }
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'camera': return Camera;
      case 'lock': return Lock;
      case 'sensor': return Monitor;
      default: return Shield;
    }
  };

  const getBatteryColor = (battery: number) => {
    if (battery > 50) return 'bg-green-500';
    if (battery > 20) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            An ninh & Bảo mật
          </h1>
          <p className="text-gray-600">
            Giám sát an ninh và quản lý hệ thống bảo mật
          </p>
        </div>
        <button className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center transition-colors hover:scale-105 transform duration-200">
          <Plus className="w-5 h-5 mr-2" />
          Thêm thiết bị
        </button>
      </div>

      {/* Security Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Thiết bị hoạt động
              </p>
              <p className="text-2xl font-bold text-green-600 mt-2">
                {securityDevices.filter(d => d.status === 'online').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Cảnh báo hôm nay
              </p>
              <p className="text-2xl font-bold text-yellow-600 mt-2">
                {securityEvents.filter(e => e.status === 'warning').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Thiết bị offline
              </p>
              <p className="text-2xl font-bold text-red-600 mt-2">
                {securityDevices.filter(d => d.status === 'offline').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
              <Monitor className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Lượt truy cập
              </p>
              <p className="text-2xl font-bold text-blue-600 mt-2">1,247</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <Key className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Security Devices */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Thiết bị bảo mật</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {securityDevices.map((device) => {
            const DeviceIcon = getDeviceIcon(device.type);
            return (
              <div key={device.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      device.status === 'online' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      <DeviceIcon className={`w-5 h-5 ${
                        device.status === 'online' ? 'text-green-600' : 'text-red-600'
                      }`} />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{device.name}</h4>
                      <p className="text-sm text-gray-500">{device.location}</p>
                    </div>
                  </div>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(device.status)}`}>
                    {getStatusText(device.status)}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Kiểm tra cuối:</span>
                    <span className="text-gray-900">{device.lastCheck}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Pin:</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${getBatteryColor(device.battery)}`}
                          style={{ width: `${device.battery}%` }}
                        ></div>
                      </div>
                      <span className="text-gray-900">{device.battery}%</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Security Events */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 sm:mb-0">
              Nhật ký an ninh
            </h2>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Tìm kiếm sự kiện..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="normal">Bình thường</option>
                <option value="warning">Cảnh báo</option>
                <option value="alert">Báo động</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sự kiện
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vị trí
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Người dùng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thời gian
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phương thức
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {securityEvents.map((event) => (
                <tr key={event.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{event.title}</div>
                      <div className="text-sm text-gray-500 mt-1">{event.description}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-gray-900">{event.location}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{event.user}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{event.date}</div>
                    <div className="text-xs text-gray-500">{event.time}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                      {event.method === 'key_card' ? 'Thẻ từ' :
                       event.method === 'motion_sensor' ? 'Cảm biến' :
                       event.method === 'manual_check' ? 'Kiểm tra thủ công' : 'Tự động'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(event.status)}`}>
                      {getStatusText(event.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900 p-1 hover:bg-green-50 rounded transition-colors">
                        <Camera className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Security;