import React, { useState } from 'react';
import { 
  HelpCircle, Search, Book, MessageCircle, Phone, 
  Mail, Video, FileText, ChevronDown, ChevronRight 
} from 'lucide-react';

const Help: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const faqs = [
    {
      id: 1,
      question: 'Làm thế nào để thêm người thuê mới?',
      answer: 'Vào mục "Người thuê" > Nhấn "Thêm người thuê mới" > Điền thông tin cần thiết > Lưu. Hệ thống sẽ tự động tạo hồ sơ và gửi thông báo.'
    },
    {
      id: 2,
      question: 'Cách tạo hóa đơn thanh toán?',
      answer: 'Vào "Thanh toán" > "Tạo hóa đơn mới" > Chọn phòng và người thuê > Nhập số tiền > Chọn hạn thanh toán > Lưu và gửi.'
    },
    {
      id: 3,
      question: 'Làm sao để theo dõi công việc bảo trì?',
      answer: 'Truy cập "Bảo trì" để xem tất cả yêu cầu. Bạn có thể lọc theo trạng thái, mức độ ưu tiên và phân công nhân viên thực hiện.'
    },
    {
      id: 4,
      question: 'Cách xuất báo cáo doanh thu?',
      answer: 'Vào "Báo cáo" > Chọn loại báo cáo "Doanh thu" > Chọn khoảng thời gian > Nhấn "Xuất báo cáo" > Chọn định dạng PDF/Excel.'
    },
    {
      id: 5,
      question: 'Làm thế nào để đặt lại mật khẩu?',
      answer: 'Vào "Cài đặt" > "Bảo mật" > "Đổi mật khẩu" > Nhập mật khẩu hiện tại và mật khẩu mới > Xác nhận thay đổi.'
    }
  ];

  const quickLinks = [
    {
      title: 'Hướng dẫn sử dụng',
      description: 'Tài liệu chi tiết về các chức năng',
      icon: Book,
      color: 'bg-blue-500'
    },
    {
      title: 'Video hướng dẫn',
      description: 'Xem video demo các tính năng',
      icon: Video,
      color: 'bg-red-500'
    },
    {
      title: 'Liên hệ hỗ trợ',
      description: 'Chat trực tiếp với đội ngũ hỗ trợ',
      icon: MessageCircle,
      color: 'bg-green-500'
    },
    {
      title: 'Báo lỗi',
      description: 'Báo cáo lỗi hoặc đề xuất tính năng',
      icon: FileText,
      color: 'bg-orange-500'
    }
  ];

  const toggleFaq = (id: number) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <HelpCircle className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
          Trung tâm Hỗ trợ
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Tìm câu trả lời cho các câu hỏi thường gặp hoặc liên hệ với đội ngũ hỗ trợ của chúng tôi
        </p>
      </div>

      {/* Search */}
      <div className="max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Tìm kiếm câu hỏi, hướng dẫn..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
          />
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickLinks.map((link, index) => {
          const Icon = link.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 cursor-pointer hover:scale-105">
              <div className={`w-12 h-12 ${link.color} rounded-lg flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{link.title}</h3>
              <p className="text-sm text-gray-600">{link.description}</p>
            </div>
          );
        })}
      </div>

      {/* FAQ Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Câu hỏi thường gặp</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.id} className="border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleFaq(faq.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-gray-900">{faq.question}</span>
                {expandedFaq === faq.id ? (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-500" />
                )}
              </button>
              {expandedFaq === faq.id && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Cần hỗ trợ thêm?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giúp đỡ bạn 24/7
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <Phone className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Hotline</h3>
              <p className="text-gray-600 text-sm mb-4">Gọi ngay để được hỗ trợ</p>
              <p className="font-medium text-blue-600">1900 1234</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <Mail className="w-8 h-8 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-600 text-sm mb-4">Gửi email cho chúng tôi</p>
              <p className="font-medium text-green-600">support@propertyhub.com</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <MessageCircle className="w-8 h-8 text-purple-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
              <p className="text-gray-600 text-sm mb-4">Chat trực tiếp với chúng tôi</p>
              <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                Bắt đầu chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;