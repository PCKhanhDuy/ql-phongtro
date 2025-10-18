import React, { useState } from 'react';
import { 
  BarChart3, TrendingUp, TrendingDown, Calendar,
  DollarSign, Users, Building, PieChart,
  Filter, Download, RefreshCw
} from 'lucide-react';

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const revenueData = [
    { month: 'T1', revenue: 145000000, occupancy: 85, newTenants: 12 },
    { month: 'T2', revenue: 152000000, occupancy: 87, newTenants: 15 },
    { month: 'T3', revenue: 148000000, occupancy: 84, newTenants: 8 },
    { month: 'T4', revenue: 165000000, occupancy: 92, newTenants: 18 },
    { month: 'T5', revenue: 158000000, occupancy: 89, newTenants: 14 },
    { month: 'T6', revenue: 172000000, occupancy: 94, newTenants: 22 }
  ];

  const propertyPerformance = [
    { area: 'Khu A', revenue: 85000000, occupancy: 94, avgRent: 3200000 },
    { area: 'Khu B', revenue: 62000000, occupancy: 87, avgRent: 2800000 },
    { area: 'Khu C', revenue: 48000000, occupancy: 82, avgRent: 3500000 },
    { area: 'Khu D', revenue: 71000000, occupancy: 91, avgRent: 2900000 }
  ];

  const tenantAnalytics = [
    { type: 'Sinh viên', count: 145, percentage: 58 },
    { type: 'Nhân viên văn phòng', count: 78, percentage: 31 },
    { type: 'Gia đình nhỏ', count: 28, percentage: 11 }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const totalRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0);
  const avgOccupancy = Math.round(revenueData.reduce((sum, item) => sum + item.occupancy, 0) / revenueData.length);
  const totalNewTenants = revenueData.reduce((sum, item) => sum + item.newTenants, 0);
  const revenueGrowth = ((revenueData[revenueData.length - 1].revenue - revenueData[0].revenue) / revenueData[0].revenue * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Phân tích & Thống kê
          </h1>
          <p className="text-gray-600">
            Phân tích chi tiết hiệu suất kinh doanh và xu hướng thị trường
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="week">7 ngày qua</option>
            <option value="month">30 ngày qua</option>
            <option value="quarter">3 tháng qua</option>
            <option value="year">12 tháng qua</option>
          </select>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Xuất báo cáo
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Tổng doanh thu
              </p>
              <p className="text-2xl font-bold text-green-600 mt-2">
                {formatCurrency(totalRevenue)}
              </p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-sm font-medium text-green-600">+{revenueGrowth}%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Tỷ lệ lấp đầy TB
              </p>
              <p className="text-2xl font-bold text-blue-600 mt-2">{avgOccupancy}%</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-blue-500 mr-1" />
                <span className="text-sm font-medium text-blue-600">+2.3%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <Building className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Khách thuê mới
              </p>
              <p className="text-2xl font-bold text-purple-600 mt-2">{totalNewTenants}</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-purple-500 mr-1" />
                <span className="text-sm font-medium text-purple-600">+18.2%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Doanh thu/phòng TB
              </p>
              <p className="text-2xl font-bold text-orange-600 mt-2">₫3.1M</p>
              <div className="flex items-center mt-2">
                <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                <span className="text-sm font-medium text-red-600">-1.2%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Xu hướng doanh thu</h3>
            <div className="flex items-center text-green-600">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span className="text-sm font-medium">+{revenueGrowth}%</span>
            </div>
          </div>
          
          <div className="space-y-4">
            {revenueData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-600 w-8">{item.month}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-3 w-48">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${(item.revenue / Math.max(...revenueData.map(d => d.revenue))) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">
                    {formatCurrency(item.revenue)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {item.occupancy}% lấp đầy
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Property Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Hiệu suất theo khu vực</h3>
          
          <div className="space-y-4">
            {propertyPerformance.map((property, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{property.area}</h4>
                  <span className="text-sm font-medium text-green-600">
                    {formatCurrency(property.revenue)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Lấp đầy:</span>
                    <span className="ml-2 font-medium">{property.occupancy}%</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Giá TB:</span>
                    <span className="ml-2 font-medium">{formatCurrency(property.avgRent)}</span>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        property.occupancy >= 90 ? 'bg-green-500' :
                        property.occupancy >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${property.occupancy}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tenant Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Phân tích khách thuê</h3>
          
          <div className="space-y-4">
            {tenantAnalytics.map((segment, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${
                    index === 0 ? 'bg-blue-500' :
                    index === 1 ? 'bg-green-500' : 'bg-purple-500'
                  }`}></div>
                  <span className="text-gray-700">{segment.type}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-gray-900">{segment.count}</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        index === 0 ? 'bg-blue-500' :
                        index === 1 ? 'bg-green-500' : 'bg-purple-500'
                      }`}
                      style={{ width: `${segment.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500 w-8">{segment.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Dự báo & Khuyến nghị</h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-start">
                <TrendingUp className="w-5 h-5 text-green-600 mt-0.5 mr-3" />
                <div>
                  <h4 className="font-medium text-green-900">Xu hướng tích cực</h4>
                  <p className="text-sm text-green-700 mt-1">
                    Doanh thu tăng 18.5% so với cùng kỳ năm trước. Khu A có hiệu suất tốt nhất.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-start">
                <Calendar className="w-5 h-5 text-yellow-600 mt-0.5 mr-3" />
                <div>
                  <h4 className="font-medium text-yellow-900">Cần chú ý</h4>
                  <p className="text-sm text-yellow-700 mt-1">
                    Khu C có tỷ lệ lấp đầy thấp nhất (82%). Cần xem xét điều chỉnh giá hoặc cải thiện tiện ích.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start">
                <PieChart className="w-5 h-5 text-blue-600 mt-0.5 mr-3" />
                <div>
                  <h4 className="font-medium text-blue-900">Khuyến nghị</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    Tập trung marketing vào phân khúc sinh viên (58% khách hàng). Mở rộng Khu A do hiệu suất cao.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;