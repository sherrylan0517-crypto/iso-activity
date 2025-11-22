import { Mail, Phone, MessageCircle, Leaf, Calendar } from 'lucide-react';

interface AboutPageProps {
  onBookingClick: () => void;
}

const AboutPage = ({ onBookingClick }: AboutPageProps) => {
  return (
    <div className="pb-20 px-4 animate-fade-in">
      <div className="mb-6 pt-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">關於我們</h2>
        <p className="text-sm text-gray-600">
          開始您的永續學習之旅，與其他企業代表一起學習成長
        </p>
      </div>

      <div className="bg-gradient-to-br from-green-600 to-green-500 rounded-2xl p-6 mb-6 shadow-lg">
        <Leaf className="w-12 h-12 text-white mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white text-center mb-3">
          開始您的永續學習之旅
        </h3>
        <p className="text-white/95 text-sm text-center leading-relaxed mb-6">
          立即報名參加我們的共學活動，與其他企業代表一起學習成長
        </p>

        <div className="space-y-3">
          <button
            onClick={onBookingClick}
            className="w-full bg-white text-gray-800 rounded-xl p-4 text-center font-semibold shadow-md hover:shadow-lg transition-all flex items-center justify-center active:scale-95"
          >
            <Calendar className="w-5 h-5 mr-2" />
            立即預約活動
          </button>
          <a
            href="mailto:contact@iso-sustainability.com"
            className="block bg-gray-800 text-white rounded-xl p-4 text-center font-semibold shadow-md hover:shadow-lg transition-all flex items-center justify-center"
          >
            <Mail className="w-5 h-5 mr-2" />
            聯絡我們
          </a>
        </div>
      </div>

      <div className="bg-green-100 rounded-xl p-5 shadow-md mb-4">
        <h4 className="font-semibold text-gray-800 mb-4">聯絡方式</h4>
        <div className="space-y-3">
          <a
            href="mailto:contact@iso-sustainability.com"
            className="flex items-center text-gray-700 hover:text-green-600 transition-colors"
          >
            <Mail className="w-5 h-5 mr-3 text-green-600" />
            <span>Email</span>
          </a>
          <a
            href="tel:+886-2-1234-5678"
            className="flex items-center text-gray-700 hover:text-green-600 transition-colors"
          >
            <Phone className="w-5 h-5 mr-3 text-green-600" />
            <span>電話</span>
          </a>
          <a
            href="#"
            className="flex items-center text-gray-700 hover:text-green-600 transition-colors"
          >
            <MessageCircle className="w-5 h-5 mr-3 text-green-600" />
            <span>社群媒體</span>
          </a>
        </div>
      </div>

      <div className="bg-blue-100 rounded-xl p-5 shadow-md">
        <h4 className="font-semibold text-gray-800 mb-3">關於 ISO 企業永續共學</h4>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          我們致力於透過系統化的 ISO 標準學習與實務交流，協助企業建立永續發展的管理體系。
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
          透過各種共學活動，我們希望能夠攜手打造更美好的未來。
        </p>
      </div>
    </div>
  );
};

export default AboutPage;

