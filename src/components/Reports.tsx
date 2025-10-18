import React, { useState } from 'react';
import { 
  BarChart3, TrendingUp, Download, Calendar, 
  DollarSign, Users, Building, FileText,
  PieChart, Activity, Filter
} from 'lucide-react';

const Reports: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedReport, setSelectedReport] = useState('revenue');

  const reportTypes = [
    { id: 'revenue', label: 'Báo cáo doanh thu', icon: DollarSign },
    { id: 'occupancy', label: 'Tỷ lệ lấp đầy', icon: Building },
    { id: 'tenants', label: 'Báo cáo người thuê', icon: Users },
    { id: 'maintenance', label: 'Báo cáo bảo trì', icon: Activity }
  ];

  const revenueData = [
    { month: 'T1', revenue: 145000000, target: 150000000 },
    { month: 'T2', revenue: 152000000, target: 150000000 },
    { month: 'T3', revenue: 148000000, target: 150000000 },
    { month: 'T4', revenue: 165000000, target: 160000000 },
    { month: 'T5', revenue: 158000000, target: 160000000 },
    { month: 'T6', revenue: 172000000, target: 170000000 }
  ];

  const occupancyData = [
    { area: 'Khu A', total: 50, occupied: 47, rate: 94 },
    { area: 'Khu B', total: 30, occupied: 28, rate: 93 },
    { area: 'Khu C', total: 25, occupied: 22, rate: 88 },
    { area: 'Khu D', total: 40, occupied: 35, rate: 87 }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Báo cáo & Thống kê
          </h1>
          <p className="text-gray-600">
            Phân tích dữ liệu và báo cáo chi tiết về hoạt động kinh doanh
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

      {/* Report Type Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportTypes.map((type) => {
          const Icon = type.icon;
          return (
            <button
              key={type.id}
              onClick={() => setSelectedReport(type.id)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                selectedReport === type.id
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white hover:border-gray-300 text-gray-700'
              }`}
            >
              <Icon className={`w-6 h-6 mx-auto mb-2 ${
                selectedReport === type.id ? 'text-blue-600' : 'text-gray-500'
              }`} />
              <span className="text-sm font-medium block">{type.label}</span>
            </button>
          );
        })}
      </div>

      {/* Revenue Report */}
      {selectedReport === 'revenue' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Biểu đồ doanh thu</h3>
              <div className="flex items-center text-green-600">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="text-sm font-medium">+12.5%</span>
              </div>
            </div>
            
            <div className="space-y-4">
              {revenueData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-gray-600 w-8">{item.month}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-3 w-48">
                      <div 
                        className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${(item.revenue / item.target) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">
                      {formatCurrency(item.revenue)}
                    </div>
                    <div className="text-xs text-gray-500">
                      Mục tiêu: {formatCurrency(item.target)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tổng quan</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Tổng doanh thu</span>
                  <span className="font-bold text-green-600">₫840M</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Trung bình/tháng</span>
                  <span className="font-medium">₫140M</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Tăng trưởng</span>
                  <span className="font-medium text-green-600">+12.5%</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top khu vực</h3>
              <div className="space-y-3">
                {['Khu A', 'Khu C', 'Khu B'].map((area, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-gray-700">{area}</span>
                    <span className="font-medium">₫{(280 - index * 50)}M</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Occupancy Report */}
      {selectedReport === 'occupancy' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Tỷ lệ lấp đầy theo khu vực</h3>
            <div className="space-y-4">
              {occupancyData.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">{item.area}</span>
                    <span className="text-sm text-gray-600">{item.occupied}/{item.total} phòng</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${
                          item.rate >= 90 ? 'bg-green-500' : 
                          item.rate >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${item.rate}%` }}
                      ></div>
                    </div>
                    <span className={`text-sm font-medium ${
                      item.rate >= 90 ? 'text-green-600' : 
                      item.rate >= 80 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {item.rate}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Thống kê tổng quan</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">145</div>
                <div className="text-sm text-blue-700">Tổng phòng</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">132</div>
                <div className="text-sm text-green-700">Đã thuê</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">13</div>
                <div className="text-sm text-yellow-700">Trống</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">91%</div>
                <div className="text-sm text-red-700">Tỷ lệ lấp đầy</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Export Options */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Xuất báo cáo</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <FileText className="w-5 h-5 mr-2 text-blue-600" />
            <span>Xuất PDF</span>
          </button>
          <button className="flex items-center justify-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <FileText className="w-5 h-5 mr-2 text-green-600" />
            <span>Xuất Excel</span>
          </button>
          <button className="flex items-center justify-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <FileText className="w-5 h-5 mr-2 text-purple-600" />
            <span>Gửi Email</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;