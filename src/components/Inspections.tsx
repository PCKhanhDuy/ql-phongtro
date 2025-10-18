import React, { useState } from 'react';
import { 
  ClipboardCheck, Search, Plus, Eye, Edit, Calendar,
  CheckCircle2, AlertTriangle, Clock, User, Camera,
  FileText, Star, MapPin
} from 'lucide-react';

const Inspections: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const inspections = [
    {
      id: 1,
      type: 'move-in',
      title: 'Kiểm tra nhận phòng',
      room: '301A',
      area: 'Khu A',
      tenant: 'Nguyễn Văn Anh',
      inspector: 'Trần Thị Manager',
      scheduledDate: '15/01/2024',
      completedDate: '15/01/2024',
      status: 'completed',
      score: 95,
      issues: 1,
      photos: 12
    },
    {
      id: 2,
      type: 'periodic',
      title: 'Kiểm tra định kỳ Q4',
      room: '205B',
      area: 'Khu B',
      tenant: 'Trần Thị Bình',
      inspector: 'Lê Văn Staff',
      scheduledDate: '20/12/2024',
      completedDate: null,
      status: 'scheduled',
      score: null,
      issues: null,
      photos: 0
    },
    {
      id: 3,
      type: 'move-out',
      title: 'Kiểm tra trả phòng',
      room: '102C',
      area: 'Khu C',
      tenant: 'Lê Văn Cường',
      inspector: 'Nguyễn Văn Admin',
      scheduledDate: '25/12/2024',
      completedDate: null,
      status: 'pending',
      score: null,
      issues: null,
      photos: 0
    },
    {
      id: 4,
      type: 'maintenance',
      title: 'Kiểm tra sau sửa chữa',
      room: '108A',
      area: 'Khu A',
      tenant: 'Phạm Thị Dung',
      inspector: 'Trần Thị Manager',
      scheduledDate: '18/12/2024',
      completedDate: '19/12/2024',
      status: 'completed',
      score: 88,
      issues: 2,
      photos: 8
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Hoàn thành';
      case 'scheduled':
        return 'Đã lên lịch';
      case 'pending':
        return 'Chờ thực hiện';
      case 'overdue':
        return 'Quá hạn';
      default:
        return status;
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'move-in':
        return 'Nhận phòng';
      case 'move-out':
        return 'Trả phòng';
      case 'periodic':
        return 'Định kỳ';
      case 'maintenance':
        return 'Sau sửa chữa';
      default:
        return type;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredInspections = inspections.filter(inspection => {
    const matchesSearch = inspection.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inspection.room.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inspection.tenant.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inspection.status === statusFilter;
    const matchesType = typeFilter === 'all' || inspection.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const completedInspections = inspections.filter(i => i.status === 'completed').length;
  const scheduledInspections = inspections.filter(i => i.status === 'scheduled').length;
  const pendingInspections = inspections.filter(i => i.status === 'pending').length;
  const avgScore = Math.round(inspections.filter(i => i.score).reduce((sum, i) => sum + (i.score || 0), 0) / inspections.filter(i => i.score).length);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Kiểm tra & Đánh giá
          </h1>
          <p className="text-gray-600">
            Quản lý kiểm tra phòng, đánh giá chất lượng và báo cáo
          </p>
        </div>
        <button className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center transition-colors hover:scale-105 transform duration-200">
          <Plus className="w-5 h-5 mr-2" />
          Lên lịch kiểm tra
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Đã hoàn thành
              </p>
              <p className="text-2xl font-bold text-green-600 mt-2">{completedInspections}</p>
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
                Đã lên lịch
              </p>
              <p className="text-2xl font-bold text-blue-600 mt-2">{scheduledInspections}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Chờ thực hiện
              </p>
              <p className="text-2xl font-bold text-yellow-600 mt-2">{pendingInspections}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Điểm TB
              </p>
              <p className="text-2xl font-bold text-purple-600 mt-2">{avgScore}/100</p>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
              <Star className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Inspections Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 sm:mb-0">
              Danh sách kiểm tra
            </h2>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Tìm kiếm kiểm tra..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tất cả loại</option>
                <option value="move-in">Nhận phòng</option>
                <option value="move-out">Trả phòng</option>
                <option value="periodic">Định kỳ</option>
                <option value="maintenance">Sau sửa chữa</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="completed">Hoàn thành</option>
                <option value="scheduled">Đã lên lịch</option>
                <option value="pending">Chờ thực hiện</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Kiểm tra
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phòng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Người thuê
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Người kiểm tra
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày hẹn
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Điểm số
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
              {filteredInspections.map((inspection) => (
                <tr key={inspection.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{inspection.title}</div>
                      <div className="text-sm text-gray-500">{getTypeText(inspection.type)}</div>
                      {inspection.photos > 0 && (
                        <div className="flex items-center text-xs text-gray-400 mt-1">
                          <Camera className="w-3 h-3 mr-1" />
                          {inspection.photos} ảnh
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{inspection.room}</div>
                    <div className="text-sm text-gray-500">{inspection.area}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{inspection.tenant}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{inspection.inspector}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{inspection.scheduledDate}</div>
                    {inspection.completedDate && (
                      <div className="text-xs text-green-600">
                        Hoàn thành: {inspection.completedDate}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {inspection.score ? (
                      <div className="flex items-center">
                        <span className={`text-lg font-bold ${getScoreColor(inspection.score)}`}>
                          {inspection.score}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">/100</span>
                        {inspection.issues && inspection.issues > 0 && (
                          <div className="ml-2 text-xs text-red-600">
                            {inspection.issues} vấn đề
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(inspection.status)}`}>
                      {getStatusText(inspection.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900 p-1 hover:bg-green-50 rounded transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-purple-600 hover:text-purple-900 p-1 hover:bg-purple-50 rounded transition-colors">
                        <FileText className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inspection Templates */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Mẫu kiểm tra</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { type: 'move-in', name: 'Kiểm tra nhận phòng', color: 'bg-green-500' },
            { type: 'move-out', name: 'Kiểm tra trả phòng', color: 'bg-red-500' },
            { type: 'periodic', name: 'Kiểm tra định kỳ', color: 'bg-blue-500' },
            { type: 'maintenance', name: 'Kiểm tra sau sửa chữa', color: 'bg-yellow-500' }
          ].map((template, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer">
              <div className={`w-12 h-12 ${template.color} rounded-lg flex items-center justify-center mb-3`}>
                <ClipboardCheck className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">{template.name}</h4>
              <p className="text-sm text-gray-600">Mẫu kiểm tra chuẩn cho {template.name.toLowerCase()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Inspections;