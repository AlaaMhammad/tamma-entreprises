import { useState } from 'react';
import { 
  Compass, 
  Map, 
  Car, 
  Users, 
  Briefcase, 
  Star, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowLeft,
  ChevronRight,
  CheckCircle,
  Globe,
  MessageCircle,
  Send,
  BookOpen
} from 'lucide-react';

interface LandingPageProps {
  onNavigateToApp: () => void;
  onNavigateToBlog: () => void;
}

export function LandingPage({ onNavigateToApp, onNavigateToBlog }: LandingPageProps) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const reviews = [
    {
      name: 'أحمد محمد',
      rating: 5,
      comment: 'تجربة رائعة! المرشد السياحي كان محترفاً جداً وزرنا أماكن مذهلة. التطبيق سهل الاستخدام والحجز كان سريعاً.',
      date: 'منذ أسبوع',
      avatar: '👨'
    },
    {
      name: 'فاطمة علي',
      rating: 5,
      comment: 'خمة ممتازة! استخدمت خدمة الرحلات اليومية وكانت منظمة بشكل رائع. أنصح الجميع بتجربتها.',
      date: 'منذ أسبوعين',
      avatar: '👩'
    },
    {
      name: 'خالد عبدالله',
      rating: 5,
      comment: 'أفضل تطبيق سياحي جربته! الأسعار معقولة والخدمة احترافية. سأكرر التجربة بالتأكيد.',
      date: 'منذ شهر',
      avatar: '👨‍💼'
    },
    {
      name: 'سارة حسن',
      rating: 5,
      comment: 'حجزت جولة جماعية لعائلتي وكانت تجربة لا تُنسى. شكراً TAMMA ENTREPRISES!',
      date: 'منذ شهر',
      avatar: '👩‍💼'
    }
  ];

  const services = [
    {
      icon: <Map className="w-8 h-8" />,
      title: 'جولات في المدينة',
      description: 'اكتشف المعالم الرئيسية مع مرشدين محترفين',
      color: 'from-cyan-400 to-cyan-500'
    },
    {
      icon: <Compass className="w-8 h-8" />,
      title: 'رحلات يومية',
      description: 'وجهات خارج المدينة لتجربة فريدة',
      color: 'from-pink-400 to-pink-500'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'مرشد خاص',
      description: 'خدمة مخصصة حسب احتياجاتك',
      color: 'from-cyan-500 to-pink-400'
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: 'خدمات النقل',
      description: 'نقل آمن ومريح لجميع الوجهات',
      color: 'from-pink-500 to-cyan-400'
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: 'حجوزات جماعية',
      description: 'خيارات مميزة للمجموعات والأفواج',
      color: 'from-cyan-400 to-pink-500'
    }
  ];

  const features = [
    { icon: <CheckCircle />, title: 'حجز سريع وسهل', description: 'احجز خدمتك في دقائق معدودة' },
    { icon: <CheckCircle />, title: 'أسعار تنافسية', description: 'أفضل الأسعار مع جودة عالية' },
    { icon: <CheckCircle />, title: 'مرشدون معتمدون', description: 'فريق محترف ومعتمد من الهيئة السياحية' },
    { icon: <CheckCircle />, title: 'خدمة على مدار الساعة', description: 'دعم فني متواصل لخدمتك' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-pink-50 to-cyan-50" dir="rtl">
      {/* Navigation Header */}
      <nav className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-xl flex items-center justify-center text-2xl shadow-lg">
              🧭
            </div>
            <div>
              <h1 className="font-bold text-gray-800">TAMMA ENTREPRISES</h1>
              <p className="text-xs text-gray-600">مرشدك السياحي المحلي</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateToBlog}
              className="px-4 py-2 text-gray-700 hover:text-cyan-600 transition-colors flex items-center gap-2"
            >
              <BookOpen className="w-5 h-5" />
              <span className="hidden sm:inline">المدونة</span>
            </button>
            <button
              onClick={onNavigateToApp}
              className="bg-gradient-to-r from-cyan-400 to-pink-500 hover:from-cyan-500 hover:to-pink-600 text-white px-6 py-2 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <span>تسجيل الدخول</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-3xl flex items-center justify-center text-5xl shadow-2xl animate-bounce">
              🧭
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            اكتشف عالماً من <span className="bg-gradient-to-r from-cyan-500 to-pink-500 bg-clip-text text-transparent">المغامرات السياحية</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            مع TAMMA ENTREPRISES، استمتع بأفضل تجربة سياحية مع مرشدين محترفين معتمدين. نوفر لك خمس خدمات متميزة لرحلة لا تُنسى.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onNavigateToApp}
              className="bg-gradient-to-r from-cyan-400 to-pink-500 hover:from-cyan-500 hover:to-pink-600 text-white px-8 py-4 rounded-2xl transition-all shadow-lg hover:shadow-xl text-lg font-medium flex items-center gap-2"
            >
              <span>ابدأ رحلتك الآن</span>
              <ArrowLeft className="w-5 h-5" />
            </button>
            <a
              href="#services"
              className="bg-white hover:bg-gray-50 text-gray-800 px-8 py-4 rounded-2xl transition-all shadow-lg hover:shadow-xl text-lg font-medium border-2 border-cyan-200"
            >
              تعرف على خدماتنا
            </a>
          </div>
          
          {/* Powered by Badge */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-3">تطوير وتصميم بواسطة</p>
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                H
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">Hoska Dev</p>
                <p className="text-xs text-gray-500">حلول برمجية متقدمة</p>
              </div>
              <Globe className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">خدماتنا السياحية</h2>
          <p className="text-gray-600 text-lg">خمس خدمات متميزة لتلبية جميع احتياجاتك السياحية</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 hover:shadow-xl transition-all border-2 border-cyan-100 hover:border-pink-200 group"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-r from-cyan-100 to-pink-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">لماذا تختارنا؟</h2>
            <p className="text-gray-600 text-lg">نقدم أفضل تجربة سياحية بمعايير احترافية</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="inline-flex w-12 h-12 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-xl items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
          <p className="text-gray-600 text-lg">تجارب حقيقية من عملائنا السعداء</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-cyan-100 hover:border-pink-200 transition-all hover:shadow-xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-full flex items-center justify-center text-2xl">
                  {review.avatar}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800">{review.name}</h4>
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-3 leading-relaxed">{review.comment}</p>
              <p className="text-xs text-gray-400">{review.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Download App Section */}
      <section className="bg-gradient-to-br from-cyan-400 to-pink-500 py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-xl">
            🧭
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">حمّل التطبيق الآن</h2>
          <p className="text-cyan-100 text-lg mb-8 max-w-2xl mx-auto">
            احصل على تجربة أفضل مع تطبيقنا المحمول. متوفر قريباً على جميع المنصات
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white hover:bg-gray-100 text-gray-800 px-8 py-4 rounded-2xl transition-all shadow-lg hover:shadow-xl flex items-center gap-3 justify-center">
              <Download className="w-6 h-6" />
              <div className="text-right">
                <p className="text-xs">قريباً على</p>
                <p className="font-bold">App Store</p>
              </div>
            </button>
            <button className="bg-white hover:bg-gray-100 text-gray-800 px-8 py-4 rounded-2xl transition-all shadow-lg hover:shadow-xl flex items-center gap-3 justify-center">
              <Download className="w-6 h-6" />
              <div className="text-right">
                <p className="text-xs">قريباً على</p>
                <p className="font-bold">Google Play</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
            <p className="text-gray-600 text-lg">نحن هنا للإجابة على جميع استفساراتك</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-cyan-100">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">الاسم</label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full p-3 border-2 border-cyan-200 rounded-xl focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full p-3 border-2 border-cyan-200 rounded-xl focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">رقم الجوال</label>
                  <input
                    type="tel"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    className="w-full p-3 border-2 border-cyan-200 rounded-xl focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">الرسالة</label>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    rows={4}
                    className="w-full p-3 border-2 border-cyan-200 rounded-xl focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all resize-none"
                    required
                  />
                </div>
                {formSubmitted ? (
                  <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-green-700 font-medium">تم إرسال رسالتك بنجاح!</p>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-400 to-pink-500 hover:from-cyan-500 hover:to-pink-600 text-white py-3 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>إرسال الرسالة</span>
                  </button>
                )}
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-cyan-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">البريد الإلكتروني</p>
                    <p className="font-medium text-gray-800">support@tammaentreprises.shop</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-pink-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-cyan-500 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">رقم الجوال</p>
                    <p className="font-medium text-gray-800 text-left" dir="ltr">+966 555 100 200</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-cyan-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">العنوان</p>
                    <p className="font-medium text-gray-800">المملكة العربية السعودية</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-pink-50 rounded-2xl p-6 border-2 border-cyan-200">
                <h3 className="font-bold text-gray-800 mb-3">ساعات العمل</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">السبت - الخميس</span>
                    <span className="font-medium text-gray-800">8:00 ص - 10:00 م</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">الجمعة</span>
                    <span className="font-medium text-gray-800">2:00 م - 10:00 م</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-xl flex items-center justify-center text-2xl">
                  🧭
                </div>
                <div>
                  <h3 className="font-bold">TAMMA ENTREPRISES</h3>
                  <p className="text-xs text-gray-400">مرشدك السياحي المحلي</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                نوفر أفضل الخدمات السياحية مع مرشدين محترفين معتمدين لتجربة لا تُنسى.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="text-gray-400 hover:text-cyan-400 transition-colors">الخدمات</a></li>
                <li><button onClick={onNavigateToBlog} className="text-gray-400 hover:text-cyan-400 transition-colors">المدونة</button></li>
                <li><button onClick={onNavigateToApp} className="text-gray-400 hover:text-cyan-400 transition-colors">تسجيل ال��خول</button></li>
                <li><a href="#contact" className="text-gray-400 hover:text-cyan-400 transition-colors">تواصل معنا</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">تابعنا</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-cyan-600 hover:bg-cyan-700 rounded-lg flex items-center justify-center transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-pink-600 hover:bg-pink-700 rounded-lg flex items-center justify-center transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">© 2026 TAMMA ENTREPRISES. جميع الحقوق محفوظة.</p>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors text-sm"
              >
                <span>تطوير بواسطة</span>
                <span className="font-bold">Hoska Dev</span>
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}