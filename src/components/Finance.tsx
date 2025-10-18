import React, { useState } from 'react';
import { 
  DollarSign, TrendingUp, TrendingDown, PieChart,
  CreditCard, Wallet, Receipt, Calculator,
  Calendar, Download, Filter, Eye
} from 'lucide-react';

const Finance: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const financialData = [
    {
      id: 1,
      type: 'income',
      category: 'rent',
      description: 'Tiền thuê phòng tháng 12',
      amount: 156800000,
      date: '15/12/2024',
      status: 'completed',
      reference: 'Khu A, B, C'
    },
    {
      id: 2,
      type: 'expense',
      category: 'maintenance',
      description: 'Chi phí bảo trì máy lạnh',
      amount: 2500000,
      date: '18/12/2024',
      status: 'completed',
      reference: 'Phòng 301A'
    },
    {
      id: 3,
      type: 'income',
      category: 'deposit',
      description: 'Tiền cọc người thuê mới',
      amount: 15000000,
      date: '20/12/2024',
      status: 'pending',
      reference: 'Phòng 205B'
    },
    {
      id: 4,
      type: 'expense',
      category: 'utility',
      description: 'Hóa đơn điện nước tháng 12',
      amount: 8500000,
      date: '10/12/2024',
      status: 'completed',
      reference: 'Tất cả khu vực'
    }
  ];

  const monthlyStats = {
    totalIncome: 172300000,
    totalExpense: 11000000,
    netProfit: 161300000,
    profitMargin: 93.6
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const getTypeColor = (type: string) => {
    return type === 'income' ? 'text-green-600' : 'text-red-600';
  };

  const getCategoryText = (category: string) => {
    switch (category) {
      case 'rent': return 'Tiền thuê';
      case 'deposit': return 'Tiền cọc';
      case 'maintenance': return 'Bảo trì';
      case 'utility': return 'Tiện ích';
      case 'insurance': return 'Bảo hiểm';
      default: return category;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Quản lý Tài chính
          </h1>
          <p className="text-gray-600">
            Theo dõi thu chi và phân tích tài chính chi tiết
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="week">Tuần này</option>
            <option value="month">Tháng này</option>
            <option value="quarter">Quý này</option>
            <option value="year">Năm này</option>
          </select>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Xuất báo cáo
          </button>
        </div>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Tổng thu
              </p>
              <p className="text-2xl font-bold text-green-600 mt-2">
                {formatCurrency(monthlyStats.totalIncome)}
              </p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-sm font-medium text-green-600">+12.5%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Tổng chi
              </p>
              <p className="text-2xl font-bold text-red-600 mt-2">
                {formatCurrency(monthlyStats.totalExpense)}
              </p>
              <div className="flex items-center mt-2">
                <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                <span className="text-sm font-medium text-red-600">-5.2%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Lợi nhuận
              </p>
              <p className="text-2xl font-bold text-blue-600 mt-2">
                {formatCurrency(monthlyStats.netProfit)}
              </p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-blue-500 mr-1" />
                <span className="text-sm font-medium text-blue-600">+18.3%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Tỷ suất LN
              </p>
              <p className="text-2xl font-bold text-purple-600 mt-2">
                {monthlyStats.profitMargin}%
              </p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-purple-500 mr-1" />
                <span className="text-sm font-medium text-purple-600">+2.1%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
              <PieChart className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Financial Transactions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 sm:mb-0">
              Giao dịch tài chính
            </h2>
            <div className="flex space-x-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tất cả danh mục</option>
                <option value="rent">Tiền thuê</option>
                <option value="deposit">Tiền cọc</option>
                <option value="maintenance">Bảo trì</option>
                <option value="utility">Tiện ích</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Giao dịch
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Loại
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Số tiền
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tham chiếu
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {financialData.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{transaction.description}</div>
                    <div className="text-sm text-gray-500">{getCategoryText(transaction.category)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      transaction.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {transaction.type === 'income' ? 'Thu' : 'Chi'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`font-bold ${getTypeColor(transaction.type)}`}>
                      {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {transaction.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {transaction.reference}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Budget Planning */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Ngân sách tháng</h3>
          <div className="space-y-4">
            {[
              { category: 'Tiền thuê', budgeted: 160000000, actual: 156800000 },
              { category: 'Bảo trì', budgeted: 5000000, actual: 2500000 },
              { category: 'Tiện ích', budgeted: 10000000, actual: 8500000 },
              { category: 'Quản lý', budgeted: 3000000, actual: 2800000 }
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-900">{item.category}</span>
                  <span className="text-sm text-gray-600">
                    {formatCurrency(item.actual)} / {formatCurrency(item.budgeted)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      item.actual <= item.budgeted ? 'bg-green-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${Math.min((item.actual / item.budgeted) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Phân tích chi phí</h3>
          <div className="space-y-4">
            {[
              { name: 'Bảo trì', amount: 2500000, percentage: 22.7, color: 'bg-red-500' },
              { name: 'Tiện ích', amount: 8500000, percentage: 77.3, color: 'bg-blue-500' }
            ].map((expense, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${expense.color}`}></div>
                  <span className="text-gray-700">{expense.name}</span>
                </div>
                <div className="text-right">
                  <div className="font-medium text-gray-900">{formatCurrency(expense.amount)}</div>
                  <div className="text-sm text-gray-500">{expense.percentage}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Finance;