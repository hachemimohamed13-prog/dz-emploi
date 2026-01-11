export function OnlinePlatforms() {
  const platforms = [
    {
      name: 'الوكالة الوطنية للتشغيل (ANEM)',
      url: 'www.anem.dz',
      type: 'حكومي',
      description: 'المنصة الرسمية للتسجيل كباحث عن عمل. تسجيلك فيها يمنحك بطاقة باحث عن عمل وتتيح لك الاطلاع على العروض الحكومية والخاصة.',
      features: ['مجاني 100%', 'عروض حكومية وخاصة', 'تسجيل رسمي معترف به', 'عقود الإدماج DAIP'],
      howTo: 'أنشئ حساباً، أكمل ملفك، ثم توجه لأقرب مكتب للتأكيد',
    },
    {
      name: 'بوابة الوظيف العمومي',
      url: 'www.concours-fonction-publique.gov.dz',
      type: 'حكومي',
      description: 'المنصة الرسمية لمسابقات التوظيف في الوظيف العمومي. تُنشر فيها جميع إعلانات المسابقات للوزارات والمؤسسات العمومية.',
      features: ['مسابقات رسمية', 'وظائف دائمة ومستقرة', 'جميع القطاعات', 'إعلانات موثوقة'],
      howTo: 'تابع الإعلانات بانتظام وحضّر الملف المطلوب في الآجال المحددة',
    },
    {
      name: 'Emploitic',
      url: 'www.emploitic.com',
      type: 'خاص',
      description: 'أكبر موقع توظيف خاص في الجزائر. يضم آلاف العروض من الشركات الخاصة والمتعددة الجنسيات.',
      features: ['آلاف العروض شهرياً', 'شركات خاصة كبرى', 'تنبيهات بريدية', 'سيرة ذاتية أونلاين'],
      howTo: 'أنشئ حساباً، ارفع سيرتك الذاتية، وقدّم للعروض المناسبة',
    },
    {
      name: 'Emploi Partner',
      url: 'www.emploipartner.com',
      type: 'خاص',
      description: 'منصة توظيف جزائرية تقدم عروض عمل في مختلف القطاعات، خاصة للكفاءات والمهندسين.',
      features: ['عروض نوعية', 'قطاع المحروقات والصناعة', 'وظائف للمهندسين', 'سرية الترشح'],
      howTo: 'سجّل وفعّل التنبيهات لتلقي العروض الجديدة',
    },
    {
      name: 'LinkedIn',
      url: 'www.linkedin.com',
      type: 'دولي',
      description: 'الشبكة المهنية الأولى عالمياً. ضرورية لبناء شبكة علاقات مهنية والوصول لفرص في الشركات الكبرى.',
      features: ['شبكة علاقات مهنية', 'شركات متعددة الجنسيات', 'محتوى مهني', 'توصيات مهنية'],
      howTo: 'أنشئ ملفاً احترافياً بالإنجليزية/الفرنسية وتواصل مع المهنيين',
    },
    {
      name: 'Bayt.com',
      url: 'www.bayt.com/ar/algeria',
      type: 'عربي',
      description: 'أكبر موقع توظيف عربي. يتيح البحث عن وظائف في الجزائر والخليج والدول العربية.',
      features: ['فرص عربية ودولية', 'اختبارات مهارات', 'نصائح مهنية', 'سيرة ذاتية جاهزة'],
      howTo: 'مناسب للباحثين عن عمل في الخارج',
    },
    {
      name: 'Ouedkniss Emploi',
      url: 'www.ouedkniss.com/emploi_offres',
      type: 'خاص',
      description: 'قسم التوظيف في موقع واد كنيس الشهير. يضم عروضاً متنوعة من مؤسسات صغيرة ومتوسطة.',
      features: ['عروض متنوعة', 'مؤسسات صغيرة', 'تواصل مباشر', 'محلي'],
      howTo: 'تصفح العروض وتواصل مباشرة مع المُعلنين',
    },
    {
      name: 'Indeed الجزائر',
      url: 'dz.indeed.com',
      type: 'دولي',
      description: 'محرك بحث للوظائف يجمع العروض من مواقع متعددة. سهل الاستخدام ويوفر تنبيهات.',
      features: ['تجميع من مواقع متعددة', 'بحث سهل', 'تنبيهات بريدية', 'مجاني'],
      howTo: 'ابحث بالكلمات المفتاحية والموقع الجغرافي',
    },
  ];

  const newspapers = [
    { name: 'جريدة الوسيط', desc: 'إعلانات توظيف متنوعة' },
    { name: 'جريدة الخبر', desc: 'إعلانات مسابقات حكومية' },
    { name: 'جريدة الشروق', desc: 'عروض عمل يومية' },
    { name: 'جريدة النهار', desc: 'إعلانات توظيف' },
    { name: 'El Moudjahid', desc: 'إعلانات رسمية' },
  ];

  return (
    <section id="platforms" className="py-20 bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-4">
            منصات التوظيف
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            أين تبحث عن عمل في الجزائر؟
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            دليل شامل لأفضل المنصات والمواقع للبحث عن فرص عمل
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platforms.map((platform, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 group flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-emerald-600 transition-colors">
                    {platform.name}
                  </h3>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                  platform.type === 'حكومي' 
                    ? 'bg-green-100 text-green-700' 
                    : platform.type === 'دولي'
                    ? 'bg-blue-100 text-blue-700'
                    : platform.type === 'عربي'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-purple-100 text-purple-700'
                }`}>
                  {platform.type}
                </span>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{platform.description}</p>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {platform.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <div className="bg-emerald-50 rounded-lg p-3 mt-auto">
                <p className="text-xs text-emerald-700">
                  <strong>💡 نصيحة:</strong> {platform.howTo}
                </p>
              </div>

              <a
                href={`https://${platform.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 bg-emerald-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors"
              >
                زيارة الموقع
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* الجرائد */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">📰 الجرائد التي تنشر إعلانات التوظيف</h3>
          <p className="text-gray-600 mb-4">
            لا تزال الجرائد الورقية مصدراً مهماً لإعلانات التوظيف، خاصة للوظائف الحكومية والمسابقات الرسمية.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {newspapers.map((paper, index) => (
              <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="font-semibold text-gray-800">{paper.name}</p>
                <p className="text-xs text-gray-500">{paper.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* نصائح */}
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-amber-800 mb-3">⚠️ تحذيرات مهمة</h3>
          <ul className="text-amber-700 space-y-2 text-sm">
            <li>• <strong>لا تدفع أي مبلغ مالي</strong> للحصول على وظيفة. التوظيف مجاني في جميع المؤسسات الشرعية.</li>
            <li>• تحقق من مصداقية العروض والشركات قبل إرسال معلوماتك الشخصية.</li>
            <li>• تجنب العروض التي تعد بأجور مرتفعة جداً أو وظائف "سهلة" بدون مؤهلات.</li>
            <li>• سجّل في ANEM حتى لو كنت تبحث في مواقع خاصة - التسجيل يمنحك وضعاً قانونياً.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
