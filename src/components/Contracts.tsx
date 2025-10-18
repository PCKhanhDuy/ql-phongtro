import React, { useState } from 'react';
import { 
  FileText, Search, Plus, Eye, Edit, Download,
  Calendar, User, Building, AlertCircle, CheckCircle2
} from 'lucide-react';

const Contracts: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const contracts = [
    {
      id: 1,
      contractNumber: 'HD2024001',
      tenant: 'Nguyễn Văn Anh',
      room: '301A',
      area: 'Khu A',
      startDate: '01/01/2024',
      endDate: '31/12/2024',
      monthlyRent: 2500000,
      deposit: 5000000,
      status: 'active',
      daysUntilExpiry: 45
    },
    {
      id: 2,
      contractNumber: 'HD2024002',
      tenant: 'Trần Thị Bình',
      room: '205B',
      area: 'Khu B',
      startDate: '15/03/2024',
      endDate: '14/03/2025',
      monthlyRent: 3000000,
      deposit: 6000000,
      status: 'active',
      daysUntilExpiry: 120
    },
    {
      id: 3,
      contractNumber: 'HD2024003',
      tenant: 'Lê Văn Cường',
      room: '102C',
      area: 'Khu C',
      startDate: '01/02/2024',
      endDate: '31/01/2025',
      monthlyRent: 4000000,
      deposit: 8000000,
      status: 'expiring',
      daysUntilExpiry: 15
    },
    {
      id: 4,
      contractNumber: 'HD2023045',
      tenant: 'Phạm Thị Dung',
      room: '108A',
      area: 'Khu A',
      startDate: '01/06/2023',
      endDate: '31/05/2024',
      monthlyRent: 2800000,
      deposit: 5600000,
      status: 'expired',
      daysUntilExpiry: -30
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'expiring':
        return 'bg-yellow-100 text-yellow-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      case 'terminated':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Đang hiệu lực';
      case 'expiring':
        return 'Sắp hết hạn';
      case 'expired':
        return 'Đã hết hạn';
      case 'terminated':
        return 'Đã chấm dứt';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return CheckCircle2;
      case 'expiring':
      case 'expired':
        return AlertCircle;
      default:
        return FileText;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const filteredContracts = contracts.filter(contract => {
    const matchesSearch = contract.tenant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.room.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.contractNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || contract.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeContracts = contracts.filter(c => c.status === 'active').length;
  const expiringContracts = contracts.filter(c => c.status === 'expiring').length;
  const expiredContracts = contracts.filter(c => c.status === 'expired').length;
  const totalValue = contracts.reduce((sum, c) => sum + c.monthlyRent, 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Quản lý Hợp đồng
          </h1>
          <p className="text-gray-600">
            Quản lý tất cả hợp đồng thuê và theo dõi thời hạn
          </p>
        </div>
        <button className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center transition-colors hover:scale-105 transform duration-200">
          <Plus className="w-5 h-5 mr-2" />
          Tạo hợp đồng mới
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Hợp đồng hiệu lực
              </p>
              <p className="text-2xl font-bold text-green-600 mt-2">{activeContracts}</p>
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
                Sắp hết hạn
              </p>
              <p className="text-2xl font-bold text-yellow-600 mt-2">{expiringContracts}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Đã hết hạn
              </p>
              <p className="text-2xl font-bold text-red-600 mt-2">{expiredContracts}</p>
            </div>
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Tổng giá trị
              </p>
              <p className="text-2xl font-bold text-blue-600 mt-2">
                {formatCurrency(totalValue)}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Contracts Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 sm:mb-0">
              Danh sách hợp đồng
            </h2>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Tìm kiếm hợp đồng..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="active">Đang hiệu lực</option>
                <option value="expiring">Sắp hết hạn</option>
                <option value="expired">Đã hết hạn</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hợp đồng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Người thuê
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phòng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thời hạn
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tiền thuê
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
              {filteredContracts.map((contract) => {
                const StatusIcon = getStatusIcon(contract.status);
                return (
                  <tr key={contract.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{contract.contractNumber}</div>
                      <div className="text-sm text-gray-500">
                        Cọc: {formatCurrency(contract.deposit)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-white" />
                        </div>
                        <div className="ml-3">
                          <div className="font-medium text-gray-900">{contract.tenant}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{contract.room}</div>
                      <div className="text-sm text-gray-500">{contract.area}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {contract.startDate} - {contract.endDate}
                      </div>
                      <div className={`text-xs ${
                        contract.daysUntilExpiry <= 30 && contract.daysUntilExpiry > 0 
                          ? 'text-yellow-600' 
                          : contract.daysUntilExpiry <= 0 
                          ? 'text-red-600' 
                          : 'text-gray-500'
                      }`}>
                        {contract.daysUntilExpiry > 0 
                          ? `Còn ${contract.daysUntilExpiry} ngày`
                          : contract.daysUntilExpiry === 0
                          ? 'Hết hạn hôm nay'
                          : `Quá hạn ${Math.abs(contract.daysUntilExpiry)} ngày`
                        }
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-medium text-gray-900">
                        {formatCurrency(contract.monthlyRent)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <StatusIcon className={`w-4 h-4 mr-2 ${
                          contract.status === 'active' ? 'text-green-500' :
                          contract.status === 'expiring' ? 'text-yellow-500' : 'text-red-500'
                        }`} />
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(contract.status)}`}>
                          {getStatusText(contract.status)}
                        </span>
                      </div>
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
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Contract Templates */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Mẫu hợp đồng</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer">
            <FileText className="w-8 h-8 text-blue-600 mb-2" />
            <h4 className="font-medium text-gray-900">Hợp đồng thuê phòng</h4>
            <p className="text-sm text-gray-600 mt-1">Mẫu hợp đồng chuẩn cho thuê phòng trọ</p>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer">
            <FileText className="w-8 h-8 text-green-600 mb-2" />
            <h4 className="font-medium text-gray-900">Phụ lục hợp đồng</h4>
            <p className="text-sm text-gray-600 mt-1">Phụ lục điều chỉnh điều khoản</p>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer">
            <FileText className="w-8 h-8 text-purple-600 mb-2" />
            <h4 className="font-medium text-gray-900">Biên bản bàn giao</h4>
            <p className="text-sm text-gray-600 mt-1">Biên bản bàn giao phòng và tài sản</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contracts;