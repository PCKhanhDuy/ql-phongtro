import React, { useState } from 'react';
import { Building, MapPin, Plus, Search, Filter, Eye, Edit, Trash } from 'lucide-react';

const Properties: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArea, setSelectedArea] = useState('all');

  const properties = [
    {
      id: 1,
      name: 'Khu A - Tòa nhà chính',
      address: '123 Đường ABC, Quận 1, TP.HCM',
      totalRooms: 50,
      occupiedRooms: 42,
      rentRange: '2.5M - 4.5M',
      status: 'active'
    },
    {
      id: 2,
      name: 'Khu B - Tòa phụ',
      address: '456 Đường DEF, Quận 2, TP.HCM',
      totalRooms: 30,
      occupiedRooms: 28,
      rentRange: '2.0M - 3.5M',
      status: 'active'
    },
    {
      id: 3,
      name: 'Khu C - Căn hộ dịch vụ',
      address: '789 Đường GHI, Quận 3, TP.HCM',
      totalRooms: 25,
      occupiedRooms: 20,
      rentRange: '3.0M - 5.0M',
      status: 'maintenance'
    }
  ];

  const rooms = [
    {
      id: 1,
      number: '101A',
      area: 'Khu A',
      size: '25m²',
      rent: '2.5M',
      tenant: 'Nguyễn Văn A',
      status: 'occupied',
      dueDate: '15/12/2024'
    },
    {
      id: 2,
      number: '102A',
      area: 'Khu A',
      size: '30m²',
      rent: '3.0M',
      tenant: null,
      status: 'available',
      dueDate: null
    },
    {
      id: 3,
      number: '103A',
      area: 'Khu A',
      size: '25m²',
      rent: '2.5M',
      tenant: 'Trần Thị B',
      status: 'occupied',
      dueDate: '20/12/2024'
    },
    {
      id: 4,
      number: '201B',
      area: 'Khu B',
      size: '28m²',
      rent: '2.8M',
      tenant: null,
      status: 'maintenance',
      dueDate: null
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'occupied':
        return 'bg-green-100 text-green-800';
      case 'available':
        return 'bg-blue-100 text-blue-800';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Hoạt động';
      case 'occupied':
        return 'Đã thuê';
      case 'available':
        return 'Trống';
      case 'maintenance':
        return 'Bảo trì';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Quản lý Khu vực & Phòng
          </h1>
          <p className="text-gray-600">
            Quản lý tất cả khu vực và phòng trọ trong hệ thống
          </p>
        </div>
        <button className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center transition-colors hover:scale-105 transform duration-200">
          <Plus className="w-5 h-5 mr-2" />
          Thêm khu vực mới
        </button>
      </div>

      {/* Properties Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <div key={property.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-200">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Building className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-gray-900">{property.name}</h3>
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${getStatusColor(property.status)}`}>
                      {getStatusText(property.status)}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  {property.address}
                </div>
                <div className="flex justify-between">
                  <span>Tổng phòng:</span>
                  <span className="font-medium">{property.totalRooms}</span>
                </div>
                <div className="flex justify-between">
                  <span>Đã thuê:</span>
                  <span className="font-medium text-green-600">{property.occupiedRooms}</span>
                </div>
                <div className="flex justify-between">
                  <span>Giá thuê:</span>
                  <span className="font-medium">₫{property.rentRange}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500">
                  Tỷ lệ lấp đầy: {Math.round((property.occupiedRooms / property.totalRooms) * 100)}%
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Rooms Management */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 sm:mb-0">
              Danh sách phòng
            </h2>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Tìm kiếm phòng..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              {/* Filter */}
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tất cả khu vực</option>
                <option value="A">Khu A</option>
                <option value="B">Khu B</option>
                <option value="C">Khu C</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phòng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Khu vực
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Diện tích
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Giá thuê
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Người thuê
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hạn thanh toán
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {rooms.map((room) => (
                <tr key={room.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{room.number}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {room.area}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {room.size}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-medium text-gray-900">₫{room.rent}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {room.tenant ? (
                      <span className="text-gray-900">{room.tenant}</span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(room.status)}`}>
                      {getStatusText(room.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {room.dueDate || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900 p-1 hover:bg-green-50 rounded transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900 p-1 hover:bg-red-50 rounded transition-colors">
                        <Trash className="w-4 h-4" />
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

export default Properties;