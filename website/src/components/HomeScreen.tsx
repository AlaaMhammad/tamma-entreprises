import { Order } from '../App';
import { Clock, MapPin, Users, TrendingUp, Award, Sparkles, ArrowRight, Calendar, Phone, Star, Compass, Car, Map, Briefcase, Play, CheckCircle, AlertCircle } from 'lucide-react';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'city-tours': return 'جولات في المدينة';
      case 'day-trips': return 'رحلات يومية';
      case 'private-guide': return 'مرشد خاص';
      case 'transportation': return 'خدمات النقل';
      case 'group-bookings': return 'حجوزات جماعية';
      default: return 'خدمة سياحية';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'city-tours': return <Map className="w-5 h-5" />;
      case 'day-trips': return <Compass className="w-5 h-5" />;
      case 'private-guide': return <Users className="w-5 h-5" />;
      case 'transportation': return <Car className="w-5 h-5" />;
      case 'group-bookings': return <Briefcase className="w-5 h-5" />;
      default: return <span className="text-2xl">🧭</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-pink-50 to-cyan-50 pb-24" dir="rtl">
      {/* Compact Header */}
      <div className="bg-white/40 backdrop-blur-sm border-b border-cyan-200 sticky top-0 z-20">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🧭</span>
              </div>
              <div>
                <h1 className="text-gray-900 text-lg">TAMMA ENTREPRISES</h1>
                <p className="text-xs text-gray-500">مرشدك السياحي المحلي</p>
              </div>
            </div>
            <button className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center hover:bg-cyan-200 transition-colors">
              <Phone className="w-5 h-5 text-cyan-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 space-y-5 pt-5">
        {/* Hero Banner */}
        <div className="relative bg-gradient-to-br from-cyan-500 via-cyan-600 to-pink-500 rounded-lg overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>
          
          <div className="relative p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-white text-xl font-bold mb-2">اكتشف جمال المملكة! 🧭</h2>
                <p className="text-cyan-100 text-sm mb-4">
                  مرشد سياحي محترف • تجارب سياحية مميزة
                </p>
                <button
                  onClick={onSelectService}
                  className="bg-white text-cyan-700 rounded-lg px-6 py-3 font-medium hover:bg-cyan-50 transition-all flex items-center gap-2 group"
                >
                  <span>احجز جولتك الآن</span>
                  <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-cyan-600" />
              <span className="text-xs text-gray-600">إجمالي الحجوزات</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <Award className="w-4 h-4 text-pink-600" />
              <span className="text-xs text-gray-600">الرحلات المكتملة</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{completedOrders.length}</p>
          </div>
        </div>

        {/* Active Orders */}
        {pendingOrders.length > 0 && (
          <div className="w-full">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-gray-900 font-bold">حجوزاتك النشطة</h3>
              <button
                onClick={onViewHistory}
                className="text-sm text-cyan-600 hover:text-cyan-700 flex items-center gap-1"
              >
                <span>عرض الكل</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {pendingOrders.slice(0, 2).map((order) => (
                <button
                  key={order.id}
                  onClick={onViewHistory}
                  className="w-full bg-white/40 backdrop-blur-sm rounded-lg p-4 hover:bg-cyan-50 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      order.status === 'in-progress' 
                        ? 'bg-gradient-to-br from-cyan-400 to-pink-500 text-white' 
                        : 'bg-cyan-100 text-cyan-700'
                    }`}>
                      {getServiceIcon(order.serviceType)}
                    </div>
                    <div className="flex-1 text-right">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-gray-900">{getServiceName(order.serviceType)}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          order.status === 'in-progress' 
                            ? 'bg-gradient-to-r from-cyan-400 to-pink-500 text-white' 
                            : order.status === 'pending'
                              ? 'bg-cyan-100 text-cyan-700'
                              : 'bg-gray-100 text-gray-600'
                        }`}>
                          {order.status === 'in-progress' ? 'قيد التنفيذ' : order.status === 'pending' ? 'قيد المراجعة' : order.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {order.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {order.time}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-cyan-100">
                        <div className="flex items-center gap-1 text-xs text-gray-600">
                          <MapPin className="w-3 h-3" />
                          <span className="truncate max-w-[180px]">{order.address}</span>
                        </div>
                        <div className="text-cyan-700 font-bold text-sm">{order.price} ر.س</div>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Service Categories */}
        <div>
          <h3 className="text-gray-900 font-bold mb-3">خدماتنا المميزة</h3>
          <div className="space-y-3">
            <button
              onClick={onSelectService}
              className="w-full bg-gradient-to-br from-cyan-400 via-cyan-500 to-cyan-600 p-5 text-white hover:from-cyan-500 hover:via-cyan-600 hover:to-cyan-700 transition-all active:scale-98 cursor-pointer relative overflow-hidden group rounded-2xl shadow-lg"
            >
              <div className="relative z-10 flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Map className="w-7 h-7" />
                </div>
                <div className="text-right flex-1">
                  <h4 className="font-bold text-lg mb-0.5">جولات في المدينة</h4>
                  <p className="text-xs text-cyan-100">اكتشف المعالم السياحية الرئيسية</p>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mb-16 group-hover:scale-150 transition-transform"></div>
            </button>

            <button
              onClick={onSelectService}
              className="w-full bg-gradient-to-br from-pink-400 via-pink-500 to-pink-600 p-5 text-white hover:from-pink-500 hover:via-pink-600 hover:to-pink-700 transition-all active:scale-98 cursor-pointer relative overflow-hidden group rounded-2xl shadow-lg"
            >
              <div className="relative z-10 flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Compass className="w-7 h-7" />
                </div>
                <div className="text-right flex-1">
                  <h4 className="font-bold text-lg mb-0.5">رحلات يومية</h4>
                  <p className="text-xs text-pink-100">استكشف وجهات خارج المدينة</p>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mb-16 group-hover:scale-150 transition-transform"></div>
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={onSelectService}
                className="bg-gradient-to-br from-cyan-300 via-cyan-400 to-cyan-500 p-5 text-white hover:from-cyan-400 hover:via-cyan-500 hover:to-cyan-600 transition-all active:scale-95 cursor-pointer relative overflow-hidden group rounded-2xl shadow-lg w-full"
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                    <Users className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold mb-1">مرشد خاص</h4>
                  <p className="text-xs text-cyan-100">خدمة مخصصة لك</p>
                </div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mb-12 group-hover:scale-150 transition-transform"></div>
              </button>

              <button
                onClick={onSelectService}
                className="bg-gradient-to-br from-pink-300 via-pink-400 to-pink-500 p-5 text-white hover:from-pink-400 hover:via-pink-500 hover:to-pink-600 transition-all active:scale-95 cursor-pointer relative overflow-hidden group rounded-2xl shadow-lg w-full"
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                    <Car className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold mb-1">خدمات النقل</h4>
                  <p className="text-xs text-pink-100">نقل آمن ومريح</p>
                </div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mb-12 group-hover:scale-150 transition-transform"></div>
              </button>
            </div>
          </div>
          <button
            onClick={onSelectService}
            className="w-full mt-4 bg-white border-2 border-cyan-400 text-cyan-700 py-3.5 rounded-xl hover:bg-cyan-50 transition-all flex items-center justify-center gap-2 group font-semibold shadow-md"
          >
            <span>عرض جميع الخدمات</span>
            <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white/40 backdrop-blur-sm rounded-lg p-5">
          <h3 className="text-gray-900 font-bold text-xl text-center mb-5">لماذا TAMMA ENTREPRISES؟</h3>
          <div className="space-y-4">
            <div className="text-center">
              <div className="w-14 h-14 bg-cyan-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <span className="text-3xl">🧭</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-1">مرشدون محترفون</h4>
              <p className="text-sm text-gray-600">
                مرشدون معتمدون ذوو خبرة عالية
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <Award className="w-7 h-7 text-pink-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-1">تجارب مميزة</h4>
              <p className="text-sm text-gray-600">
                برامج سياحية منسقة بعناية فائقة
              </p>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="bg-white/40 backdrop-blur-sm rounded-lg p-5">
          <h3 className="text-gray-900 font-bold mb-4">آراء عملائنا</h3>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-2">
                "تجربة رائعة! المرشد السياحي كان محترف جداً والجولة ممتعة."
              </p>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-full"></div>
                <span className="text-xs text-gray-500">أحمد محمد</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-2">
                "خدمة ممتازة وسريعة. الرحلة كانت منظمة بشكل رائع!"
              </p>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-cyan-500 rounded-full"></div>
                <span className="text-xs text-gray-500">سارة عبدالله</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-br from-cyan-100 via-pink-100 to-cyan-100 rounded-lg p-5">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-900 mb-1">تحتاج مساعدة؟</h4>
              <p className="text-sm text-gray-600 mb-2">تواصل معنا للحصول على استشارة مجانية</p>
              <button 
                className="inline-flex items-center gap-1 text-sm text-cyan-700 font-medium hover:text-cyan-800"
              >
                <span>اتصل الآن</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
