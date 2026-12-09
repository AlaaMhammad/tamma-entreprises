interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-pink-50 to-cyan-50 p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white/40 backdrop-blur-sm rounded-lg p-6">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-cyan-100 to-pink-100 rounded-lg p-4">
            <p className="text-sm text-cyan-900">
              <strong>آخر تحديث:</strong> 5 فبراير 2026
            </p>
            <p className="text-sm text-cyan-800 mt-2">
              مرحباً بك في TAMMA ENTREPRISES. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بالشروط والأحكام التالية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدام تطبيق TAMMA ENTREPRISES، فإنك توافق على هذه الشروط وسياسة الخصوصية. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">2. الخدمات المقدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              TAMMA ENTREPRISES هو تطبيق لحجز خدمات الإرشاد السياحي المحلي في المملكة العربية السعودية. نوفر:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>جولات سياحية في معالم المدينة الرئيسية</li>
              <li>رحلات يومية إلى وجهات خارج المدينة</li>
              <li>خدمات مرشد سياحي خاص ومخصص</li>
              <li>خدمات النقل السياحي الآمن والمريح</li>
              <li>حجوزات جماعية للمجموعات والأفواج السياحية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">3. التسجيل والحساب</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>يجب أن يكون عمرك 18 عاماً أو أكثر للتسجيل</li>
              <li>يجب تقديم معلومات صحيحة ودقيقة عند التسجيل</li>
              <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور الخاصة بك</li>
              <li>أنت مسؤول عن جميع الأنشطة التي تحدث ضمن حسابك</li>
              <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به لحسابك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">4. الحجز والدفع</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. إتمام الحجز:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>يجب ملء جميع تفاصيل الحجز المطلوبة بدقة</li>
                <li>يجب تحديد عدد الأشخاص ومدة الجولة بوضوح</li>
                <li>الحجز يعتبر مؤكداً بعد استلام إشعار التأكيد</li>
                <li>نحتفظ بالحق في رفض أو إلغاء أي حجز</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. الأسعار:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>جميع الأسعار مُعلنة بالريال السعودي</li>
                <li>الأسعار قابلة للتغيير دون إشعار مسبق</li>
                <li>السعر المؤكد هو السعر وقت الحجز</li>
                <li>الأسعار تشمل خدمة المرشد السياحي (حسب نوع الخدمة)</li>
                <li>جميع الأسعار شاملة لضريبة القيمة المضافة 15%</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. طرق الدفع:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>حالياً نقبل الدفع النقدي فقط عند بدء الخدمة</li>
                <li>قريباً سنضيف طرق دفع إلكترونية آمنة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">5. الإلغاء والاسترداد</h3>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-3">
              <p className="text-sm text-yellow-900">
                <strong>سياسة الإلغاء:</strong>
              </p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>قبل 48 ساعة:</strong> إلغاء مجاني بدون أي رسوم</li>
              <li><strong>24-48 ساعة:</strong> رسوم إلغاء 30% من قيمة الحجز</li>
              <li><strong>أقل من 24 ساعة:</strong> رسوم إلغاء 60% من قيمة الحجز</li>
              <li><strong>عدم الحضور:</strong> لا يحق لك استرداد المبلغ</li>
              <li>في حالة الإلغاء من طرفنا (ظروف طارئة، إلخ)، يتم استرداد كامل المبلغ</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">6. السلوك والمسؤولية</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong className="text-gray-800">يجب عليك:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>احترام المرشدين السياحيين وطاقم العمل</li>
              <li>التواجد في نقطة الانطلاق في الموعد المحدد</li>
              <li>الالتزام بتعليمات المرشد السياحي خلال الجولة</li>
              <li>إبلاغنا بأي احتياجات خاصة أو قيود صحية</li>
              <li>عدم طلب أي خدمات غير قانونية أو غير أخلاقية</li>
              <li>احترام المعالم السياحية والأماكن المقدسة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">7. مسؤولية المرشد السياحي</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>جميع المرشدين معتمدون ولديهم تراخيص سارية</li>
              <li>المرشدون ملتزمون بمعايير الاحترافية والأمانة</li>
              <li>المرشد مسؤول عن سلامة المجموعة خلال الجولة</li>
              <li>المرشدون مؤمّنون ضد الحوادث والأضرار</li>
              <li>المرشدون يتحدثون العربية والإنجليزية على الأقل</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">8. إخلاء المسؤولية</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>أنت مسؤول عن صحتك ولياقتك البدنية للمشاركة في الجولة</li>
              <li>نوصي بإبلاغ المرشد بأي حالات صحية خاصة</li>
              <li>لسنا مسؤولين عن الحوادث الناجمة عن عدم اتباع التعليمات</li>
              <li>قد يتم تعديل مسار الجولة حسب الظروف الجوية أو الأمنية</li>
              <li>نحن لا نضمن توفر جميع المرشدين في جميع الأوقات</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">9. الحالات الصحية والقيود</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>يجب إبلاغنا بأي حالات صحية قد تؤثر على المشاركة</li>
              <li>يجب ذكر أي قيود حركية أو احتياجات خاصة</li>
              <li>نحتفظ بالحق في رفض الحجز إذا لم نتمكن من تلبية المتطلبات</li>
              <li>المرشدون سيبذلون قصارى جهدهم لتلبية احتياجاتك الخاصة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">10. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات في التطبيق (نصوص، صور، معلومات، شعارات) محمية بحقوق الملكية الفكرية. لا يحق لك نسخها أو توزيعها دون إذن كتابي منا.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">11. التصوير والنشر</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>قد نلتقط صوراً خلال الجولات لأغراض تسويقية</li>
              <li>بموافقتك، يمكننا نشر صور الجولات في مواد ترويجية</li>
              <li>يمكنك طلب عدم التصوير أو النشر بإبلاغنا مسبقاً</li>
              <li>احترام خصوصية الآخرين عند التصوير في الأماكن العامة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">12. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. التعديلات تصبح سارية فور نشرها. استمرارك في استخدام التطبيق يعني قبولك للشروط المعدلة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">13. القانون الساري</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط لأنظمة وقوانين المملكة العربية السعودية. أي نزاع ينشأ عن استخدام التطبيق يحل وفقاً للقوانين السعودية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">14. اتصل بنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لأي أسئلة أو استفسارات حول شروط الاستخدام، يرجى التواصل معنا:
            </p>
            <div className="bg-gradient-to-r from-cyan-50 to-pink-50 border border-cyan-200 rounded-lg p-4">
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> support@tammaentreprises.shop</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الجوال:</strong> +966 555 100 200</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الموقع:</strong> tammaentreprises.shop</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              TAMMA ENTREPRISES - جميع الحقوق محفوظة © 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
