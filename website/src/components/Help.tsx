import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle, Info, Shield } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [activeCategory, setActiveCategory] = useState('general');
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-pink-50 to-cyan-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-cyan-400 to-pink-500 p-6 rounded-b-3xl shadow-xl mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl">
                🧭
              </div>
              <h1 className="text-white text-xl font-bold">المساعدة والدعم</h1>
            </div>
            <p className="text-cyan-100 text-sm">��لأسئلة الشائعة والمساعدة</p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-5">
        {/* Quick Contact Cards */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-gradient-to-br from-cyan-400 to-cyan-500 p-5 rounded-2xl text-white hover:from-cyan-500 hover:to-cyan-600 transition-all shadow-lg active:scale-95">
            <Phone className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">اتصل بنا</p>
          </button>
          <button className="bg-gradient-to-br from-green-500 to-green-600 p-5 rounded-2xl text-white hover:from-green-600 hover:to-green-700 transition-all shadow-lg active:scale-95">
            <MessageSquare className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">واتساب</p>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-2 border-2 border-cyan-100">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveCategory('general')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'general'
                  ? 'bg-gradient-to-r from-cyan-400 to-pink-500 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-cyan-50'
              }`}
            >
              عام
            </button>
            <button
              onClick={() => setActiveCategory('booking')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'booking'
                  ? 'bg-gradient-to-r from-cyan-400 to-pink-500 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-cyan-50'
              }`}
            >
              الحجز
            </button>
            <button
              onClick={() => setActiveCategory('payment')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'payment'
                  ? 'bg-gradient-to-r from-cyan-400 to-pink-500 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-cyan-50'
              }`}
            >
              الدفع
            </button>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-cyan-600" />
            </div>
            <h3 className="text-gray-800 font-medium">الأسئلة الشائعة</h3>
          </div>
          <div className="space-y-3">
            {activeCategory === 'general' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl hover:from-cyan-100 hover:to-pink-100 border border-cyan-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كيف أحجز جولة سياحية؟</span>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">يمكنك حجز جولة سياحية من خلال الضغط على زر "احجز الآن" في الشريط السفلي، ثم اختيار نوع الخدمة (جولات في المدينة، رحلات يومية، مرشد خاص، خدمات النقل، أو حجوزات جماعية) وملء عدد الأشخاص والتاريخ ونقطة الانطلاق.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl hover:from-cyan-100 hover:to-pink-100 border border-cyan-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هي أنواع الخدمات المتوفرة؟</span>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نوفر 5 أنواع من الخدمات السياحية: جولات في المدينة (اكتشف المعالم الرئيسية)، رحلات يومية (وجهات خارج المدينة)، مرشد خاص (خدمة مخصصة)، خدمات النقل (نقل آمن ومريح)، وحجوزات جماعية (للمجموعات والأفواج).</p>
                  </div>
                </details>
                <details key={2} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl hover:from-cyan-100 hover:to-pink-100 border border-cyan-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني إلغاء الحجز؟</span>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك إلغاء الحجز قبل 48 ساعة من موعد الجولة دون أي رسوم إضافية. الإلغاء بعد ذلك قد يتطلب رسوم حسب السياسة.</p>
                  </div>
                </details>
                <details key={3} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl hover:from-cyan-100 hover:to-pink-100 border border-cyan-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل السعر يشمل النقل والدخول؟</span>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، جميع أسعارنا تشمل خدمة المرشد السياحي والنقل (حسب نوع الخدمة) ورسوم الدخول للمعالم السياحية. كما نوفر جميع التسهيلات اللازمة.</p>
                  </div>
                </details>
                <details key={4} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl hover:from-cyan-100 hover:to-pink-100 border border-cyan-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني تخصيص برنامج الجولة؟</span>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك تحديد تفضيلاتك والأماكن التي تود زيارتها. مرشدونا سيعملون معك لإعداد برنامج مخصص يناسب احتياجاتك واهتماماتك.</p>
                  </div>
                </details>
                <details key={5} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl hover:from-cyan-100 hover:to-pink-100 border border-cyan-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل المرشدون السياحيون معتمدون؟</span>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، جميع مرشدينا السياحيين معتمدون ولديهم تراخيص سارية من الهيئة العامة للسياحة. كما أنهم مؤمنون ضد الحوادث ولديهم خبرة واسعة في السياحة المحلية.</p>
                  </div>
                </details>
              </>
            )}
            {activeCategory === 'booking' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl hover:from-cyan-100 hover:to-pink-100 border border-cyan-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كيف أحدد نقطة الانطلاق؟</span>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">عند الحجز، يمكنك تحديد نقطة الانطلاق المناسبة لك (فندقك، منزلك، أو أي موقع آخر). سيتم استلامك من هناك في الموعد المحدد.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl hover:from-cyan-100 hover:to-pink-100 border border-cyan-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هو الحد الأدنى لعدد الأشخاص؟</span>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">يمكنك الحجز لشخص واحد أو أكثر. لدينا خيارات للأفراد والمجموعات الصغيرة والحجوزات الجماعية الكبيرة حتى 50 شخصاً.</p>
                  </div>
                </details>
                <details key={2} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl hover:from-cyan-100 hover:to-pink-100 border border-cyan-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">متى يتم تأكيد الحجز؟</span>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">يتم تأكيد الحجز فوراً بعد إتمام الطلب. ستصلك رسالة تأكيد تحتوي على جميع تفاصيل الجولة ومعلومات المرشد السياحي.</p>
                  </div>
                </details>
                <details key={3} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl hover:from-cyan-100 hover:to-pink-100 border border-cyan-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كم تستغرق الجولة؟</span>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">مدة الجولة تختلف حسب النوع: جولات في المدينة (3-4 ساعات)، رحلات يومية (8-10 ساعات)، مرشد خاص (حسب الطلب)، خدمات النقل (حسب المسافة)، وحجوزات جماعية (حسب البرنامج).</p>
                  </div>
                </details>
              </>
            )}
            {activeCategory === 'payment' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl hover:from-cyan-100 hover:to-pink-100 border border-cyan-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هي طرق الدفع المتاحة؟</span>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">حالياً نوفر الدفع النقدي عند بدء الجولة. السعر النهائي يشمل جميع الخدمات ورسوم الدخول وضريبة القيمة المضافة 15%.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl hover:from-cyan-100 hover:to-pink-100 border border-cyan-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل الأسعار ثابتة؟</span>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">السعر المؤكد هو السعر وقت الحجز. نقدم أحياناً عروضاً خاصة وخصومات للحجوزات الجماعية والمسبقة.</p>
                  </div>
                </details>
              </>
            )}
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
              <Phone className="w-5 h-5 text-cyan-600" />
            </div>
            <h3 className="text-gray-800 font-medium">معلومات التواصل</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-cyan-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-cyan-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">البريد الإلكتروني</p>
                <p className="text-sm text-gray-800 font-medium">support@tammaentreprises.shop</p>
              </div>
            </div>
            
            <div className="bg-pink-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-pink-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">رقم الجوال</p>
                <p className="text-sm text-gray-800 font-medium">+966 555 100 200</p>
              </div>
            </div>
            
            <div className="bg-cyan-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-5 h-5 text-cyan-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">الموقع الإلكتروني</p>
                <a 
                  href="https://tammaentreprises.shop" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm text-cyan-600 hover:text-cyan-700 font-medium hover:underline"
                >
                  tammaentreprises.shop
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-gradient-to-r from-cyan-100 to-pink-100 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-gray-800 font-medium">ساعات العمل</h3>
          </div>
          <div className="space-y-3">
            <div className="bg-white/60 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">السبت - الخميس</span>
              <span className="text-sm text-gray-800 font-medium">8:00 ص - 10:00 م</span>
            </div>
            <div className="bg-white/60 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">الجمعة</span>
              <span className="text-sm text-gray-800 font-medium">2:00 م - 10:00 م</span>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 text-center">
          <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-3 text-3xl shadow-lg">
            🧭
          </div>
          <p className="text-gray-800 font-medium mb-1">TAMMA ENTREPRISES</p>
          <p className="text-sm text-gray-600">مرشدك السياحي المحلي</p>
          <p className="text-xs text-gray-500 mt-2">© 2026 جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}
