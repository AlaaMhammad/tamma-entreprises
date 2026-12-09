import { User, FileText, CheckCircle, AlertTriangle, Phone, Mail, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/5c45cb1c6f6295e50268190cc0f31a3843e314d4.png";
import step2Image from "figma:asset/fdddf23984198cd03e1b55f1c983966b036febb8.png";
import step3Image from "figma:asset/9ef63fa0b2df0e1c40d9368e377d355b18b65898.png";
import logoImage from "figma:asset/0475b7c2b3385491db94f962a5d542fd45086229.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة \"حسابي\" الوردية (أيقونة المستخدم في أقصى اليسار من شريط التنقل السفلي) للوصول إلى إعدادات حسابك.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن منطقة الخطر",
      description: 'في صفحة الإعدادات، قم بالتمرير للأسفل بعد أقسام "حسابي" و"الدعم والمساعدة" و"الشروط والسياسات". ستجد قسم "منطقة الخطر" في الأسفل، وفيه زر "حذف الحساب" باللون الأحمر الفاتح مع أيقونة سلة المهملات.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة منبثقة بعنوان "تحذير: حذف الحساب" مع تنبيه بأن "هذا الإجراء لا يمكن التراجع عنه" وأنه سيتم حذف جميع بياناتك وحجوزاتك السياحية نهائياً. اضغط على زر "حذف الحساب" الأحمر الداكن لإتمام العملية، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(135deg, #e0f7fa 0%, #f3e5f5 50%, #fce4ec 100%)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(135deg, #00d4ff 0%, #7c4dff 50%, #ff4081 100%)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <img 
            src={logoImage} 
            alt="TAMMA ENTREPRISES Logo" 
            className="w-40 h-40 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl">TAMMA ENTREPRISES 🧭</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="p-6 rounded-3xl mb-12 flex gap-4" style={{ background: 'linear-gradient(to right, #ffebee, #fce4ec)', borderRight: '4px solid #ff1744' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#c62828' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#b71c1c' }}>تحذير هام</h3>
            <p style={{ color: '#c62828' }}>
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك وحجوزاتك السياحية ومعلوماتك الشخصية بشكل دائم من TAMMA ENTREPRISES.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow" style={{ border: '2px solid transparent', backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #00d4ff, #7c4dff, #ff4081)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #00d4ff, #7c4dff)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#7c4dff' }} />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="rounded-3xl p-4 shadow-inner" style={{ background: 'linear-gradient(135deg, #e0f7fa, #f3e5f5)' }}>
                        <img 
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#7c4dff' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}