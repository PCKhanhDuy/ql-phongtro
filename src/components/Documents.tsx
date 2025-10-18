import React, { useState } from 'react';
import { FileText, Search, Plus, Eye, Download, Upload, Folder, File, Image, BeefIcon as FileIcon, Calendar, User, Tag, Filter } from 'lucide-react';

const Documents: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedFolder, setSelectedFolder] = useState('all');

  const documents = [
    {
      id: 1,
      name: 'Hợp đồng thuê phòng 301A.pdf',
      type: 'contract',
      category: 'pdf',
      size: '2.5 MB',
      uploadDate: '15/12/2024',
      uploadedBy: 'Nguyễn Văn Admin',
      folder: 'contracts',
      tags: ['hợp đồng', 'phòng 301A', 'khu A'],
      status: 'active'
    },
    {
      id: 2,
      name: 'Biên bản bàn giao phòng 205B.docx',
      type: 'handover',
      category: 'document',
      size: '1.2 MB',
      uploadDate: '12/12/2024',
      uploadedBy: 'Trần Thị Manager',
      folder: 'handovers',
      tags: ['bàn giao', 'phòng 205B', 'khu B'],
      status: 'active'
    },
    {
      id: 3,
      name: 'Hóa đơn điện nước tháng 11.xlsx',
      type: 'invoice',
      category: 'spreadsheet',
      size: '856 KB',
      uploadDate: '01/12/2024',
      uploadedBy: 'Phạm Thị Accountant',
      folder: 'invoices',
      tags: ['hóa đơn', 'điện nước', 'tháng 11'],
      status: 'archived'
    },
    {
      id: 4,
      name: 'Ảnh phòng 102C sau sửa chữa.jpg',
      type: 'photo',
      category: 'image',
      size: '3.8 MB',
      uploadDate: '18/12/2024',
      uploadedBy: 'Lê Văn Staff',
      folder: 'maintenance',
      tags: ['ảnh', 'phòng 102C', 'sửa chữa'],
      status: 'active'
    },
    {
      id: 5,
      name: 'Báo cáo doanh thu Q4 2024.pdf',
      type: 'report',
      category: 'pdf',
      size: '4.2 MB',
      uploadDate: '20/12/2024',
      uploadedBy: 'Nguyễn Văn Admin',
      folder: 'reports',
      tags: ['báo cáo', 'doanh thu', 'Q4 2024'],
      status: 'active'
    }
  ];

  const folders = [
    { id: 'contracts', name: 'Hợp đồng', count: 45, color: 'bg-blue-100 text-blue-800' },
    { id: 'invoices', name: 'Hóa đơn', count: 128, color: 'bg-green-100 text-green-800' },
    { id: 'reports', name: 'Báo cáo', count: 23, color: 'bg-purple-100 text-purple-800' },
    { id: 'maintenance', name: 'Bảo trì', count: 67, color: 'bg-yellow-100 text-yellow-800' },
    { id: 'handovers', name: 'Bàn giao', count: 34, color: 'bg-pink-100 text-pink-800' },
    { id: 'legal', name: 'Pháp lý', count: 12, color: 'bg-red-100 text-red-800' }
  ];

  const getFileIcon = (category: string) => {
    switch (category) {
      case 'pdf': return FileIcon;
      case 'image': return Image;
      case 'document': return FileText;
      case 'spreadsheet': return FileText;
      default: return File;
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'contract': return 'Hợp đồng';
      case 'invoice': return 'Hóa đơn';
      case 'report': return 'Báo cáo';
      case 'photo': return 'Ảnh';
      case 'handover': return 'Bàn giao';
      default: return type;
    }
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || doc.category === categoryFilter;
    const matchesFolder = selectedFolder === 'all' || doc.folder === selectedFolder;
    return matchesSearch && matchesCategory && matchesFolder;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Quản lý Tài liệu
          </h1>
          <p className="text-gray-600">
            Lưu trữ và quản lý tất cả tài liệu, hợp đồng, hóa đơn
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center transition-colors">
            <Upload className="w-5 h-5 mr-2" />
            Tải lên
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center transition-colors hover:scale-105 transform duration-200">
            <Plus className="w-5 h-5 mr-2" />
            Tạo thư mục
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Tổng tài liệu
              </p>
              <p className="text-2xl font-bold text-blue-600 mt-2">{documents.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Thư mục
              </p>
              <p className="text-2xl font-bold text-green-600 mt-2">{folders.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <Folder className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Dung lượng
              </p>
              <p className="text-2xl font-bold text-purple-600 mt-2">12.3 GB</p>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Tải lên hôm nay
              </p>
              <p className="text-2xl font-bold text-orange-600 mt-2">8</p>
            </div>
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
              <Upload className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Folders Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Thư mục</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {folders.map((folder) => (
            <button
              key={folder.id}
              onClick={() => setSelectedFolder(folder.id)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 hover:scale-105 ${
                selectedFolder === folder.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Folder className="w-8 h-8 text-blue-500" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900">{folder.name}</div>
                    <div className="text-sm text-gray-500">{folder.count} tài liệu</div>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${folder.color}`}>
                  {folder.count}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 sm:mb-0">
              Danh sách tài liệu
            </h2>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Tìm kiếm tài liệu..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tất cả loại</option>
                <option value="pdf">PDF</option>
                <option value="document">Word</option>
                <option value="spreadsheet">Excel</option>
                <option value="image">Hình ảnh</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tên tài liệu
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Loại
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Kích thước
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Người tải
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày tải
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tags
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredDocuments.map((doc) => {
                const FileIcon = getFileIcon(doc.category);
                return (
                  <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <FileIcon className={`w-8 h-8 ${
                          doc.category === 'pdf' ? 'text-red-500' :
                          doc.category === 'image' ? 'text-green-500' :
                          doc.category === 'document' ? 'text-blue-500' :
                          'text-purple-500'
                        }`} />
                        <div>
                          <div className="font-medium text-gray-900">{doc.name}</div>
                          <div className="text-sm text-gray-500">{getTypeText(doc.type)}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                        {doc.category.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                      {doc.size}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-white" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{doc.uploadedBy}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                      {doc.uploadDate}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {doc.tags.slice(0, 2).map((tag, index) => (
                          <span key={index} className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                            {tag}
                          </span>
                        ))}
                        {doc.tags.length > 2 && (
                          <span className="text-xs text-gray-500">+{doc.tags.length - 2}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900 p-1 hover:bg-green-50 rounded transition-colors">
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

      {/* Upload Area */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tải lên tài liệu mới</h3>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2">Kéo thả tài liệu vào đây hoặc</p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
            Chọn tệp
          </button>
          <p className="text-xs text-gray-500 mt-2">
            Hỗ trợ: PDF, DOC, DOCX, XLS, XLSX, JPG, PNG (Tối đa 10MB)
          </p>
        </div>
      </div>
    </div>
  );
};

export default Documents;