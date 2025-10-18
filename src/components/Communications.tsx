import React, { useState } from 'react';
import { 
  MessageSquare, Search, Plus, Send, Phone, Mail,
  User, Clock, Paperclip, Star, Archive, Trash
} from 'lucide-react';

const Communications: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedConversation, setSelectedConversation] = useState(1);
  const [messageText, setMessageText] = useState('');

  const conversations = [
    {
      id: 1,
      tenant: 'Nguyễn Văn Anh',
      room: '301A',
      lastMessage: 'Máy lạnh phòng em bị hỏng, anh có thể sửa giúp em không?',
      lastMessageTime: '10:30',
      unreadCount: 2,
      status: 'active',
      priority: 'high'
    },
    {
      id: 2,
      tenant: 'Trần Thị Bình',
      room: '205B',
      lastMessage: 'Em đã chuyển tiền thuê tháng 12 rồi ạ',
      lastMessageTime: '09:15',
      unreadCount: 0,
      status: 'active',
      priority: 'normal'
    },
    {
      id: 3,
      tenant: 'Lê Văn Cường',
      room: '102C',
      lastMessage: 'Khi nào em có thể gia hạn hợp đồng ạ?',
      lastMessageTime: 'Hôm qua',
      unreadCount: 1,
      status: 'active',
      priority: 'normal'
    }
  ];

  const messages = [
    {
      id: 1,
      conversationId: 1,
      sender: 'tenant',
      senderName: 'Nguyễn Văn Anh',
      message: 'Chào anh, máy lạnh phòng em bị hỏng từ hôm qua ạ',
      time: '09:30',
      date: '19/12/2024',
      attachments: []
    },
    {
      id: 2,
      conversationId: 1,
      sender: 'admin',
      senderName: 'Quản lý',
      message: 'Chào em, anh đã ghi nhận. Anh sẽ cử thợ qua kiểm tra trong chiều nay.',
      time: '09:45',
      date: '19/12/2024',
      attachments: []
    },
    {
      id: 3,
      conversationId: 1,
      sender: 'tenant',
      senderName: 'Nguyễn Văn Anh',
      message: 'Dạ cảm ơn anh. Em sẽ ở nhà chờ.',
      time: '10:00',
      date: '19/12/2024',
      attachments: []
    },
    {
      id: 4,
      conversationId: 1,
      sender: 'tenant',
      senderName: 'Nguyễn Văn Anh',
      message: 'Anh ơi, giờ này thợ đã đến chưa ạ?',
      time: '10:30',
      date: '19/12/2024',
      attachments: []
    }
  ];

  const currentConversation = conversations.find(c => c.id === selectedConversation);
  const currentMessages = messages.filter(m => m.conversationId === selectedConversation);

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // Add message logic here
      setMessageText('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Liên lạc & Tin nhắn
          </h1>
          <p className="text-gray-600">
            Giao tiếp với người thuê và quản lý tin nhắn
          </p>
        </div>
        <button className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center transition-colors hover:scale-105 transform duration-200">
          <Plus className="w-5 h-5 mr-2" />
          Tin nhắn mới
        </button>
      </div>

      {/* Communication Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Tin nhắn chưa đọc
              </p>
              <p className="text-2xl font-bold text-red-600 mt-2">
                {conversations.reduce((sum, c) => sum + c.unreadCount, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Cuộc trò chuyện
              </p>
              <p className="text-2xl font-bold text-blue-600 mt-2">{conversations.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Ưu tiên cao
              </p>
              <p className="text-2xl font-bold text-yellow-600 mt-2">
                {conversations.filter(c => c.priority === 'high').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
              <Star className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Phản hồi TB
              </p>
              <p className="text-2xl font-bold text-green-600 mt-2">15 phút</p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex h-96">
          {/* Conversations List */}
          <div className="w-1/3 border-r border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Tìm cuộc trò chuyện..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="overflow-y-auto h-full">
              {conversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation.id)}
                  className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${
                    selectedConversation === conversation.id ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {conversation.tenant}
                          </p>
                          {conversation.unreadCount > 0 && (
                            <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1 ml-2">
                              {conversation.unreadCount}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">{conversation.room}</p>
                        <p className="text-sm text-gray-600 truncate mt-1">
                          {conversation.lastMessage}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-500">{conversation.lastMessageTime}</span>
                    {conversation.priority === 'high' && (
                      <Star className="w-3 h-3 text-yellow-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{currentConversation?.tenant}</h3>
                    <p className="text-sm text-gray-500">{currentConversation?.room}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Phone className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {currentMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.sender === 'admin'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    <p className="text-sm">{message.message}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'admin' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Paperclip className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  placeholder="Nhập tin nhắn..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Communication Templates */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Mẫu tin nhắn</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: 'Nhắc nhở thanh toán',
              content: 'Kính chào anh/chị, tiền thuê phòng tháng này đã đến hạn thanh toán...',
              category: 'payment'
            },
            {
              title: 'Thông báo bảo trì',
              content: 'Chúng tôi sẽ tiến hành bảo trì hệ thống vào ngày...',
              category: 'maintenance'
            },
            {
              title: 'Gia hạn hợp đồng',
              content: 'Hợp đồng thuê phòng của anh/chị sẽ hết hạn vào...',
              category: 'contract'
            }
          ].map((template, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer">
              <h4 className="font-medium text-gray-900 mb-2">{template.title}</h4>
              <p className="text-sm text-gray-600 mb-3">{template.content}</p>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Sử dụng mẫu
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Communications;