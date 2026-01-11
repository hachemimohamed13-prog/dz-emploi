export function JobSearchTips() {
  const cvSections = [
    { title: 'المعلومات الشخصية', items: ['الاسم الكامل', 'تاريخ ومكان الميلاد', 'العنوان', 'الهاتف', 'البريد الإلكتروني (احترافي)', 'صورة شخصية رسمية'] },
    { title: 'الهدف المهني', items: ['جملة أو جملتين تلخص طموحك', 'خصصها لكل وظيفة', 'كن محدداً وواقعياً'] },
    { title: 'المؤهلات العلمية', items: ['من الأحدث للأقدم', 'اسم الشهادة والتخصص', 'المؤسسة والسنة', 'المعدل إن كان جيداً'] },
    { title: 'الخبرة المهنية', items: ['اسم المؤسسة والفترة', 'المنصب والمهام', 'الإنجازات بالأرقام', 'التدريبات تُحسب كخبرة'] },
    { title: 'المهارات', items: ['اللغات ومستواها', 'البرامج والأدوات التقنية', 'المهارات الناعمة', 'الشهادات المهنية'] },
  ];

  const interviewTips = [
    { phase: 'قبل المقابلة', tips: ['ابحث عن الشركة ونشاطها', 'اقرأ إعلان الوظيفة جيداً', 'حضّر إجابات للأسئلة الشائعة', 'جهّز أسئلة لتطرحها', 'نم جيداً ليلة المقابلة'] },
    { phase: 'يوم المقابلة', tips: ['احضر قبل 15 دقيقة', 'ارتدِ ملابس رسمية مناسبة', 'احمل نسخاً من وثائقك', 'أغلق هاتفك', 'كن مبتسماً وواثقاً'] },
    { phase: 'أثناء المقابلة', tips: ['استمع جيداً للأسئلة', 'أجب بوضوح وإيجاز', 'أعطِ أمثلة من خبرتك', 'لا تنتقد أصحاب عمل سابقين', 'اسأل عن الراتب بلباقة'] },
    { phase: 'بعد المقابلة', tips: ['أرسل رسالة شكر', 'تابع بعد أسبوع', 'قيّم أداءك للتحسين', 'لا تيأس من أي نتيجة'] },
  ];

  const commonQuestions = [
    { q: 'حدثني عن نفسك', a: 'لخص مسارك ومؤهلاتك في 2 دقيقة. ركز على ما يفيد الوظيفة.' },
    { q: 'لماذا تريد هذه الوظيفة؟', a: 'أظهر اهتمامك بالشركة وكيف تتناسب مهاراتك مع المنصب.' },
    { q: 'ما نقاط قوتك؟', a: 'اذكر 3 نقاط مع أمثلة عملية تثبتها.' },
    { q: 'ما نقاط ضعفك؟', a: 'اذكر ضعفاً حقيقياً وكيف تعمل على تحسينه.' },
    { q: 'أين ترى نفسك بعد 5 سنوات؟', a: 'أظهر طموحاً واقعياً مرتبطاً بالشركة.' },
    { q: 'لماذا تركت عملك السابق؟', a: 'كن إيجابياً ولا تنتقد. ركز على البحث عن تطور.' },
  ];

  const networkingTips = [
    { title: 'بناء الحضور الرقمي', icon: '💻', tips: ['أنشئ ملفاً احترافياً على LinkedIn', 'أضف صورة رسمية وعنوان واضح', 'اكتب ملخصاً جذاباً', 'أضف خبراتك ومهاراتك', 'اطلب توصيات من زملائك'] },
    { title: 'التواصل الفعال', icon: '🤝', tips: ['تواصل مع المهنيين في مجالك', 'شارك محتوى مفيد', 'علق على منشورات الآخرين', 'احضر الملتقيات والندوات', 'انضم للمجموعات المهنية'] },
    { title: 'الاستفادة من العلاقات', icon: '🔗', tips: ['أخبر معارفك أنك تبحث عن عمل', 'اطلب تقديمك للأشخاص المناسبين', 'تابع مع من قابلتهم', 'كن مفيداً للآخرين أيضاً', 'لا تخجل من طلب المساعدة'] },
  ];

  const skillsDevelopment = [
    { category: 'اللغات', skills: ['الفرنسية (ضرورية للقطاع الخاص والحكومي)', 'الإنجليزية (مطلوبة في IT والشركات الدولية)', 'اختبارات: DELF, DALF, TOEFL, IELTS'] },
    { category: 'المهارات التقنية', skills: ['Microsoft Office (Word, Excel, PowerPoint)', 'أدوات مجالك التخصصي', 'أساسيات الإنترنت والتواصل الرقمي', 'شهادات مهنية معترف بها'] },
    { category: 'المهارات الناعمة', skills: ['التواصل الفعال', 'العمل ضمن فريق', 'حل المشكلات', 'إدارة الوقت', 'القيادة والمبادرة'] },
  ];

  return (
    <section id="tips" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-semibold mb-4">
            نصائح ذهبية
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            دليل شامل للبحث عن عمل
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            استراتيجيات فعالة ومجربة تساعدك في الحصول على الوظيفة المناسبة
          </p>
        </div>

        {/* قسم السيرة الذاتية */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">📄</span>
            <h3 className="text-2xl font-bold text-gray-800">كيف تكتب سيرة ذاتية ناجحة؟</h3>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-2xl p-6 mb-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cvSections.map((section, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-blue-700 mb-3">{index + 1}. {section.title}</h4>
                  <ul className="space-y-1">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <h4 className="font-bold text-amber-800 mb-2">💡 نصائح إضافية للسيرة الذاتية</h4>
            <ul className="grid md:grid-cols-2 gap-2 text-sm text-amber-700">
              <li>• اجعلها في صفحتين كحد أقصى</li>
              <li>• استخدم تنسيقاً بسيطاً وواضحاً</li>
              <li>• تجنب الأخطاء الإملائية (راجعها جيداً)</li>
              <li>• خصص CV لكل وظيفة تتقدم لها</li>
              <li>• احفظها بصيغة PDF</li>
              <li>• لا تكذب أو تبالغ في المعلومات</li>
            </ul>
          </div>
        </div>

        {/* قسم المقابلة */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">🎯</span>
            <h3 className="text-2xl font-bold text-gray-800">التحضير للمقابلة</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {interviewTips.map((phase, index) => (
              <div key={index} className="bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 rounded-xl p-4">
                <h4 className="font-bold text-emerald-700 mb-3 text-center">{phase.phase}</h4>
                <ul className="space-y-2">
                  {phase.tips.map((tip, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-emerald-500">✓</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* الأسئلة الشائعة في المقابلات */}
          <div className="bg-gray-50 rounded-2xl p-6">
            <h4 className="font-bold text-gray-800 mb-4">❓ الأسئلة الأكثر شيوعاً في المقابلات</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {commonQuestions.map((item, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="font-semibold text-gray-800 mb-2">"{item.q}"</p>
                  <p className="text-sm text-gray-600">💡 {item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* شبكة العلاقات */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">🤝</span>
            <h3 className="text-2xl font-bold text-gray-800">بناء شبكة العلاقات المهنية</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {networkingTips.map((section, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-3xl">{section.icon}</span>
                  <h4 className="font-bold text-purple-700">{section.title}</h4>
                </div>
                <ul className="space-y-2">
                  {section.tips.map((tip, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2"></span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* تطوير المهارات */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">📚</span>
            <h3 className="text-2xl font-bold text-gray-800">تطوير المهارات</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {skillsDevelopment.map((section, index) => (
              <div key={index} className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-xl p-6">
                <h4 className="font-bold text-indigo-700 mb-4">{section.category}</h4>
                <ul className="space-y-2">
                  {section.skills.map((skill, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <h4 className="font-bold text-emerald-800 mb-2">🎓 منصات تعلم مجانية</h4>
            <div className="grid md:grid-cols-4 gap-4 text-sm">
              <div className="bg-white rounded-lg p-3 text-center">
                <p className="font-semibold">Coursera</p>
                <p className="text-gray-500">دورات جامعية</p>
              </div>
              <div className="bg-white rounded-lg p-3 text-center">
                <p className="font-semibold">LinkedIn Learning</p>
                <p className="text-gray-500">مهارات مهنية</p>
              </div>
              <div className="bg-white rounded-lg p-3 text-center">
                <p className="font-semibold">Udemy</p>
                <p className="text-gray-500">مهارات تقنية</p>
              </div>
              <div className="bg-white rounded-lg p-3 text-center">
                <p className="font-semibold">YouTube</p>
                <p className="text-gray-500">محتوى متنوع</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
