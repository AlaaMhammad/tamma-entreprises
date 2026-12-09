import { ServiceType } from '../App';
import { Map, Plane, UserCheck, Car, Users, Check, Sparkles, ArrowRight } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'city-tours' as ServiceType,
      name: 'جولات في المدينة',
      description: 'استكشف معالم المدينة مع مرشد محلي',
      icon: Map,
      color: 'from-cyan-400 via-cyan-500 to-cyan-600',
      bgPattern: 'from-cyan-400/10 to-cyan-600/5',
      features: ['مرشد محلي خبير', 'معالم سياحية متعددة', 'مدة مرنة'],
      price: 'من 300 ر.س'
    },
    {
      id: 'day-trips' as ServiceType,
      name: 'رحلات يومية',
      description: 'رحلات يوم كامل خارج المدينة',
      icon: Plane,
      color: 'from-pink-400 via-pink-500 to-pink-600',
      bgPattern: 'from-pink-400/10 to-pink-600/5',
      features: ['وجهات مميزة', 'نقل مريح', 'وجبات مشمولة'],
      price: 'من 600 ر.س'
    },
    {
      id: 'private-guide' as ServiceType,
      name: 'مرشد خاص',
      description: 'مرشد سياحي خاص لرحلتك المخصصة',
      icon: UserCheck,
      color: 'from-cyan-500 via-teal-500 to-cyan-600',
      bgPattern: 'from-cyan-500/10 to-cyan-600/5',
      features: ['خدمة شخصية', 'برنامج مرن', 'لغات متعددة'],
      price: 'من 400 ر.س'
    },
    {
      id: 'transportation' as ServiceType,
      name: 'خدمات النقل',
      description: 'نقل آمن ومريح بين الوجهات',
      icon: Car,
      color: 'from-pink-500 via-rose-500 to-pink-600',
      bgPattern: 'from-pink-500/10 to-pink-600/5',
      features: ['سيارات حديثة', 'سائقون محترفون', 'مواعيد مرنة'],
      price: 'من 150 ر.س'
    },
    {
      id: 'group-bookings' as ServiceType,
      name: 'حجوزات جماعية',
      description: 'جولات مخصصة للمجموعات الكبيرة',
      icon: Users,
      color: 'from-cyan-600 via-cyan-700 to-teal-700',
      bgPattern: 'from-cyan-600/10 to-teal-700/5',
      features: ['أسعار مخفضة', 'حافلات مريحة', 'تنظيم كامل'],
      price: 'من 1000 ر.س'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-pink-50 to-cyan-50 p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-2xl">🧭</span>
          </div>
          <div>
            <h1 className="text-gray-900 text-xl font-bold">اختر خدمتك السياحية</h1>
            <p className="text-sm text-gray-600">استكشف المدينة مع أفضل المرشدين</p>
          </div>
        </div>
      </div>

      {/* Services List - Full Width Cards */}
      <div className="space-y-4">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <button
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="w-full bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer active:scale-98 group border-2 border-cyan-100 hover:border-pink-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Top Gradient Section */}
              <div className={`bg-gradient-to-r ${service.color} p-6 relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                      <pattern id={`pattern-${service.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="10" cy="10" r="1" fill="white" opacity="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100" height="100" fill={`url(#pattern-${service.id})`} />
                  </svg>
                </div>

                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    {/* Icon */}
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Title & Description */}
                    <div className="text-right flex-1">
                      <h3 className="font-bold text-xl text-white mb-1">{service.name}</h3>
                      <p className="text-sm text-white/90">{service.description}</p>
                    </div>
                  </div>
                  
                  {/* Arrow */}
                  <ArrowRight className="w-6 h-6 text-white flex-shrink-0 group-hover:-translate-x-1 transition-transform" />
                </div>
              </div>
              
              {/* Bottom White Section */}
              <div className={`p-5 bg-gradient-to-br ${service.bgPattern}`}>
                {/* Features */}
                <div className="grid grid-cols-1 gap-2.5 mb-4">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-cyan-600" />
                      </div>
                      <span className="text-gray-700 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t-2 border-cyan-100">
                  <div className="text-pink-600 font-bold text-lg">{service.price}</div>
                  <div className={`bg-gradient-to-r ${service.color} text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-md group-hover:shadow-lg transition-shadow`}>
                    احجز الآن
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Note */}
      <div className="mt-6 bg-white rounded-2xl p-5 shadow-lg border-2 border-cyan-100">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900 mb-1.5 text-lg">عرض خاص للزوار الجدد!</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              احصل على خصم <span className="text-pink-600 font-bold">15%</span> على أول حجز لك مع TAMMA ENTREPRISES! استمتع برحلة لا تُنسى بصحبة أفضل المرشدين المحليين.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
