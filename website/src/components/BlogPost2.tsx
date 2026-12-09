import { ChevronRight, Calendar, User, Clock, Globe, Share2, ExternalLink } from 'lucide-react';

interface BlogPost2Props {
  onNavigateBack: () => void;
}

export function BlogPost2({ onNavigateBack }: BlogPost2Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-pink-50 to-cyan-50" dir="rtl">
      {/* Navigation Header */}
      <nav className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={onNavigateBack}
            className="flex items-center gap-2 text-gray-700 hover:text-cyan-600 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
            <span>العودة للمدونة</span>
          </button>
          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-600 hover:text-cyan-600 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Article Content */}
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-4 py-1 bg-gradient-to-r from-cyan-400 to-pink-500 text-white text-sm rounded-full">
              تصميم UI/UX
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            أهمية تجربة المستخدم في تطبيقات السياحة الرقمية
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-gray-600 text-sm">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>فريق التصميم - Hoska Dev</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>3 فبراير 2026</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>7 دقائق قراءة</span>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="bg-gradient-to-br from-cyan-400 to-pink-500 rounded-2xl h-64 md:h-96 flex items-center justify-center text-8xl mb-8 shadow-xl">
          🎨
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 md:p-8 border-2 border-cyan-100 space-y-6 text-gray-800 leading-relaxed">
            
            <p className="text-xl font-medium text-cyan-700">
              في عالم السياحة الرقمية، تجربة المستخدم (UX) ليست مجرد إضافة جمالية، بل هي العامل الأساسي الذي يحدد نجاح أو فشل التطبيق. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-pink-600 font-bold underline">Hoska Dev</a>، نؤمن أن التصميم الجيد يبدأ بفهم عميق لاحتياجات المستخدم وتطلعاته.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">لماذا تجربة المستخدم حاسمة في تطبيقات السياحة؟</h2>
            
            <p>
              السائح الرقمي اليوم يتوقع أكثر من مجرد تطبيق "يعمل". يريد تجربة سلسة تجعله يشعر بالراحة والثقة منذ اللحظة الأولى. عندما طوّرنا TAMMA ENTREPRISES مع <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-pink-600 font-bold underline">Hoska Dev</a>، وضعنا أنفسنا مكان المستخدم وسألنا:
            </p>

            <ul className="list-disc list-inside space-y-2 mr-6">
              <li><strong>ما الذي يبحث عنه السائح؟</strong> معلومات واضحة عن الخدمات والأسعار</li>
              <li><strong>كيف يفضل الحجز؟</strong> عملية سريعة وبسيطة بدون تعقيدات</li>
              <li><strong>ماذا يقلقه؟</strong> الأمان، الخصوصية، وضمان جودة الخدمة</li>
              <li><strong>متى يستخدم التطبيق؟</strong> غالباً في التنقل، لذا يجب أن يكون سريعاً</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">مبادئ التصميم في TAMMA ENTREPRISES</h2>

            <p>
              كل قرار تصميمي في TAMMA ENTREPRISES مبني على مبادئ واضحة طوّرها فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-pink-600 font-bold underline">Hoska Dev</a> عبر سنوات من الخبرة:
            </p>

            <div className="bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl p-6 my-6 border-2 border-cyan-200">
              <h3 className="font-bold text-lg mb-4 text-gray-900">المبادئ الأساسية:</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-cyan-700 mb-2">1. البساطة أولاً (Simplicity First)</h4>
                  <p className="text-sm">كل شاشة في التطبيق تركز على هدف واحد واضح. لا نشتت المستخدم بخيارات كثيرة أو معلومات غير ضرورية.</p>
                </div>
                
                <div>
                  <h4 className="font-bold text-pink-700 mb-2">2. الاتساق البصري (Visual Consistency)</h4>
                  <p className="text-sm">الألوان، الخطوط، والأيقونات متسقة في جميع أنحاء التطبيق. هذا يخلق شعوراً بالاحترافية والموثوقية.</p>
                </div>
                
                <div>
                  <h4 className="font-bold text-cyan-700 mb-2">3. التغذية الراجعة الفورية (Immediate Feedback)</h4>
                  <p className="text-sm">كل إجراء يقوم به المستخدم يحصل على استجابة فورية - سواء رسوم متحركة، رسالة تأكيد، أو تغيير في الواجهة.</p>
                </div>
                
                <div>
                  <h4 className="font-bold text-pink-700 mb-2">4. التصميم الاستباقي (Proactive Design)</h4>
                  <p className="text-sm">نتوقع احتياجات المستخدم قبل أن يطلبها. مثلاً، نعرض المعلومات الأكثر أهمية أولاً.</p>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">رحلة المستخدم في TAMMA ENTREPRISES</h2>

            <p>
              دعونا نتتبع رحلة مستخدم افتراضي من اللحظة التي يفتح فيها التطبيق حتى إتمام الحجز:
            </p>

            <div className="bg-white rounded-xl p-6 my-6 border-2 border-pink-200 shadow-md">
              <h3 className="font-bold text-lg mb-4 text-gray-900">المراحل الخمس لرحلة المستخدم:</h3>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">1</div>
                  <div>
                    <h4 className="font-bold mb-1">الاكتشاف (Discovery)</h4>
                    <p className="text-sm text-gray-600">المستخدم يرى الواجهة الرئيسية النظيفة مع الخدمات الخمسة بوضوح. كل خدمة لها أيقونة مميزة ووصف مختصر.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">2</div>
                  <div>
                    <h4 className="font-bold mb-1">الاختيار (Selection)</h4>
                    <p className="text-sm text-gray-600">بنقرة واحدة، ينتقل لنموذج الحجز. التصميم المتدرج (3 خطوات) يجعل العملية أقل إرهاقاً.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">3</div>
                  <div>
                    <h4 className="font-bold mb-1">التخصيص (Customization)</h4>
                    <p className="text-sm text-gray-600">يحدد عدد الأشخاص والمدة. واجهة تفاعلية مع أزرار كبيرة سهلة اللمس.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">4</div>
                  <div>
                    <h4 className="font-bold mb-1">التأكيد (Confirmation)</h4>
                    <p className="text-sm text-gray-600">ملخص شامل للحجز مع السعر النهائي شامل الضريبة. شفافية كاملة بدون رسوم خفية.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">5</div>
                  <div>
                    <h4 className="font-bold mb-1">المتابعة (Follow-up)</h4>
                    <p className="text-sm text-gray-600">يمكنه رؤية حجوزاته في أي وقت، تتبع الحالة، والتواصل مع الدعم.</p>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">نظرية الألوان في التطبيقات السياحية</h2>

            <p>
              اختيار الألوان ليس عشوائياً. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-pink-600 font-bold underline">Hoska Dev</a>، ندرس علم نفس الألوان بعمق:
            </p>

            <ul className="list-disc list-inside space-y-2 mr-6">
              <li><strong>التركواز (#07f5e5):</strong> يرمز للمغامرة، البحر، والسماء الصافية. يعطي شعوراً بالانطلاق والحرية.</li>
              <li><strong>الوردي (#ed098e):</strong> يضيف الحيوية والطاقة. يجذب الانتباه دون أن يكون مزعجاً.</li>
              <li><strong>التدرجات (Gradients):</strong> تخلق عمقاً بصرياً وتجعل التطبيق يبدو حديثاً وديناميكياً.</li>
            </ul>

            <p>
              هذا المزيج يخلق توازناً مثالياً بين الاحترافية والودية، وهو بالضبط ما يحتاجه تطبيق سياحي.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Typography والقراءة العربية</h2>

            <p>
              النصوص العربية تحتاج لعناية خاصة. اخترنا خطوطاً واضحة سهلة القراءة حتى على الشاشات الصغيرة. كما حرصنا على:
            </p>

            <ul className="list-disc list-inside space-y-2 mr-6">
              <li>مسافات كافية بين السطور (Line Height) لتحسين القراءة</li>
              <li>أحجام خطوط متدرجة لإنشاء هرمية بصرية واضحة</li>
              <li>تباين عالٍ بين النص والخلفية للوضوح التام</li>
              <li>دعم RTL (Right-to-Left) كامل للغة العربية</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">الرسوم المتحركة والانتقالات</h2>

            <p>
              الحركة في التطبيق ليست للزينة فقط، بل لها وظائف محددة:
            </p>

            <div className="bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl p-6 my-6 border-2 border-cyan-200">
              <ul className="space-y-3">
                <li>✨ <strong>توجيه الانتباه:</strong> نستخدم الحركة لتوجيه عين المستخدم للعناصر المهمة</li>
                <li>✨ <strong>توضيح العلاقات:</strong> الانتقالات تُظهر كيف تتصل الشاشات ببعضها</li>
                <li>✨ <strong>تأكيد الإجراءات:</strong> عندما تنقر زر، يتفاعل بصرياً لتأكيد الضغطة</li>
                <li>✨ <strong>تحسين الانتظار:</strong> الرسوم المتحركة تجعل أوقات التحميل أقل إزعاجاً</li>
              </ul>
            </div>

            <p>
              لكن الأهم: جميع الحركات سريعة وناعمة. لا نستخدم رسوم متحركة طويلة أو مزعجة تبطئ التجربة.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">التصميم المتجاوب (Responsive Design)</h2>

            <p>
              السياح يستخدمون أجهزة مختلفة - هواتف، أجهزة لوحية، حتى الحواسيب المحمولة أحياناً. TAMMA ENTREPRISES يعمل بسلاسة على جميع الشاشات.
            </p>

            <p>
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-pink-600 font-bold underline">Hoska Dev</a>، نتبع نهج Mobile-First، أي نصمم للهواتف أولاً ثم نوسع للشاشات الأكبر. لماذا؟ لأن:
            </p>

            <ul className="list-disc list-inside space-y-2 mr-6">
              <li>أكثر من 80% من حجوزات السياحة تتم عبر الهواتف</li>
              <li>التصميم للهواتف يجبرنا على التركيز على الأساسيات فقط</li>
              <li>أسهل توسيع تصميم بسيط من تبسيط تصميم معقد</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">اختبار تجربة المستخدم</h2>

            <p>
              التصميم الجيد لا يُولد من فراغ، بل من اختبارات متكررة. طوّر <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-pink-600 font-bold underline">Hoska Dev</a> TAMMA ENTREPRISES عبر عدة جولات من الاختبار:
            </p>

            <div className="bg-yellow-50 border-r-4 border-yellow-400 p-6 my-6 rounded-lg">
              <p className="text-gray-800 mb-3">
                <strong>عملية الاختبار:</strong>
              </p>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>اختبارات المستخدم المبكرة (Early User Testing) مع نماذج أولية</li>
                <li>تحليل س��وك المستخدم (User Behavior Analysis) باستخدام أدوات التتبع</li>
                <li>اختبارات A/B Testing لمقارنة تصاميم مختلفة</li>
                <li>جمع ملاحظات حقيقية من مستخدمين فعليين</li>
                <li>تحسين مستمر بناءً على البيانات</li>
              </ol>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">معايير الوصول (Accessibility)</h2>

            <p>
              التطبيق الجيد يكون متاحاً للجميع، بما في ذلك ذوي الاحتياجات الخاصة. في TAMMA ENTREPRISES:
            </p>

            <ul className="list-disc list-inside space-y-2 mr-6">
              <li>الألوان لديها تباين كافٍ للأشخاص ذوي ضعف البصر</li>
              <li>الأزرار كبيرة وسهلة اللمس</li>
              <li>النصوص واضحة وقابلة للتكبير</li>
              <li>التطبيق يعمل مع قارئات الشاشة</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">الخلاصة: التصميم كميزة تنافسية</h2>

            <p>
              في سوق مزدحم بتطبيقات السياحة، التصميم الممتاز هو م�� يميزك. TAMMA ENTREPRISES ليس مجرد تطبيق حجز، بل تجربة متكاملة تبدأ من أول نظرة ولا تنتهي عند إتمام الحجز.
            </p>

            <p>
              إذا كنت تبحث عن فريق يفهم أهمية التصميم في نجاح المنتج الرقمي، <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-pink-600 font-bold underline">Hoska Dev</a> يقدم خدمات تصميم UI/UX متكاملة تجمع بين الإبداع والوظيفية.
            </p>

            {/* CTA Section */}
            <div className="bg-gradient-to-br from-cyan-400 to-pink-500 rounded-2xl p-8 text-white text-center my-8">
              <h3 className="text-2xl font-bold mb-4">هل تحتاج لتصميم احترافي؟</h3>
              <p className="mb-6 text-cyan-50">
                فريق تصميم Hoska Dev جاهز لتحويل فكرتك إلى تجربة مستخدم استثنائية
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-gray-100 text-gray-800 px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium inline-flex items-center gap-2 justify-center"
                >
                  <Globe className="w-5 h-5" />
                  <span>استكشف خدماتنا</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium inline-flex items-center gap-2 justify-center"
                >
                  <span>احجز استشارة مجانية</span>
                </a>
              </div>
            </div>

            {/* Author Bio */}
            <div className="bg-gradient-to-r from-cyan-50 to-pink-50 rounded-xl p-6 mt-8 border-2 border-cyan-200">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                  🎨
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">عن الكاتب</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    <strong>فريق التصميم - Hoska Dev</strong> - مجموعة من مصممي UX/UI المتخصصين في إنشاء تجارب رقمية استثنائية. نجمع بين الإبداع البصري والتفكير التحليلي لبناء منتجات يحبها المستخدمون.
                  </p>
                  <a
                    href="https://hoskadev.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-600 hover:text-pink-600 font-medium text-sm mt-2 inline-flex items-center gap-1"
                  >
                    <span>تعرف على فريقنا</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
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
      </footer>
    </div>
  );
}
