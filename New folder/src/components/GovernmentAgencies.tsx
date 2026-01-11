export function GovernmentAgencies() {
  const agencies = [
    {
      name: 'الوكالة الوطنية للتشغيل (ANEM)',
      fullName: 'Agence Nationale de l\'Emploi',
      description: 'تأسست سنة 1990 بموجب المرسوم التنفيذي 90-259. الهيئة الحكومية الرئيسية للتوظيف والوساطة في سوق العمل الجزائري.',
      services: [
        'التسجيل المجاني كباحث عن عمل',
        'الوساطة في التوظيف بين العمال وأصحاب العمل',
        'التوجيه والإرشاد المهني',
        'تنظيم ملتقيات التوظيف',
        'برنامج عقود الإدماج المهني (DAIP)',
        'برنامج المساعدة على الإدماج المهني (IAIG)'
      ],
      requirements: [
        'بطاقة التعريف الوطنية',
        'شهادة الإقامة',
        'الشهادات والمؤهلات',
        '4 صور شمسية'
      ],
      website: 'www.anem.dz',
      phone: '1527',
      icon: '🏛️',
      color: 'from-blue-500 to-blue-600',
    },
    {
      name: 'الوكالة الوطنية لدعم وتنمية المقاولاتية (ANADE)',
      fullName: 'Agence Nationale d\'Appui et de Développement de l\'Entrepreneuriat',
      description: 'استحدثت سنة 2020 لتحل محل ANSEJ و CNAC. تدعم مشاريع الشباب والبطالين من 18 إلى 55 سنة لإنشاء مؤسسات مصغرة.',
      services: [
        'تمويل مشاريع بقروض بدون فوائد',
        'التكوين والمرافقة في إنشاء المشاريع',
        'الإعفاءات الضريبية والجمركية',
        'ضمان القروض البنكية',
        'تمويل يصل إلى 10 ملايين دج'
      ],
      requirements: [
        'السن بين 18 و55 سنة',
        'مؤهل أو خبرة في المشروع',
        'عدم الاستفادة من جهاز دعم سابق',
        'المساهمة الشخصية (1% - 2%)'
      ],
      website: 'www.anade.dz',
      phone: '3070',
      icon: '🚀',
      color: 'from-purple-500 to-purple-600',
    },
    {
      name: 'الوكالة الوطنية لتسيير القرض المصغر (ANGEM)',
      fullName: 'Agence Nationale de Gestion du Micro-crédit',
      description: 'أنشئت سنة 2004. تمنح قروضاً مصغرة لتمويل الأنشطة الصغيرة والحرف المنزلية، خاصة للنساء والشباب في المناطق الريفية.',
      services: [
        'القرض المصغر غير المقيد (حتى 100,000 دج)',
        'القرض المقيد لشراء المواد الأولية (حتى 1 مليون دج)',
        'التمويل الثلاثي (حتى 2 مليون دج)',
        'المرافقة والتكوين',
        'فوائد مخفضة (0% - 1%)'
      ],
      requirements: [
        'السن 18 سنة فأكثر',
        'معرفة بالنشاط المراد ممارسته',
        'مقر لممارسة النشاط',
        'عدم الاستفادة من جهاز دعم آخر'
      ],
      website: 'www.angem.dz',
      phone: '3071',
      icon: '💰',
      color: 'from-amber-500 to-amber-600',
    },
    {
      name: 'وزارة العمل والتشغيل والضمان الاجتماعي',
      fullName: 'Ministère du Travail, de l\'Emploi et de la Sécurité Sociale',
      description: 'الوزارة المسؤولة عن سياسات التشغيل وتنظيم سوق العمل وحماية حقوق العمال وتطبيق قانون العمل.',
      services: [
        'إعداد سياسات التشغيل الوطنية',
        'تنظيم علاقات العمل',
        'مفتشية العمل وتفتيش ظروف العمل',
        'المصالحة في نزاعات العمل',
        'إصدار التشريعات العمالية'
      ],
      requirements: [],
      website: 'www.mtess.gov.dz',
      phone: '',
      icon: '⚖️',
      color: 'from-red-500 to-red-600',
    },
    {
      name: 'الصندوق الوطني للتأمينات الاجتماعية (CNAS)',
      fullName: 'Caisse Nationale des Assurances Sociales',
      description: 'أنشئ سنة 1992. يتولى تسيير التأمينات الاجتماعية للعمال الأجراء من تأمين صحي ومعاشات وحوادث العمل.',
      services: [
        'التأمين على المرض والأمومة',
        'التأمين على حوادث العمل والأمراض المهنية',
        'التقاعد ومعاشات الشيخوخة',
        'منح الوفاة والعجز',
        'بطاقة الشفاء للعلاج'
      ],
      requirements: [
        'التسجيل من طرف صاحب العمل',
        'دفع الاشتراكات الشهرية',
        'رقم التأمين الاجتماعي'
      ],
      website: 'www.cnas.dz',
      phone: '3020',
      icon: '🛡️',
      color: 'from-emerald-500 to-emerald-600',
    },
    {
      name: 'الديوان الوطني للإحصائيات (ONS)',
      fullName: 'Office National des Statistiques',
      description: 'يوفر إحصائيات رسمية ودقيقة حول سوق العمل والبطالة والتشغيل في الجزائر. مصدر موثوق للباحثين والمهتمين.',
      services: [
        'نشر إحصائيات البطالة الفصلية',
        'معطيات سوق العمل والتشغيل',
        'الدراسات الديموغرافية والاقتصادية',
        'التقارير السنوية والمنشورات',
        'قاعدة بيانات إحصائية متاحة للعموم'
      ],
      requirements: [],
      website: 'www.ons.dz',
      phone: '',
      icon: '📊',
      color: 'from-cyan-500 to-cyan-600',
    },
  ];

  return (
    <section id="agencies" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-4">
            الهيئات الرسمية
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            الهيئات الحكومية للتوظيف والدعم
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            تعرف على أهم الهيئات الحكومية التي تساعدك في البحث عن عمل أو إنشاء مشروعك الخاص
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {agencies.map((agency, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className={`h-2 bg-gradient-to-r ${agency.color}`}></div>
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl">{agency.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 group-hover:text-emerald-600 transition-colors">
                      {agency.name}
                    </h3>
                    <p className="text-xs text-gray-400 mb-1">{agency.fullName}</p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`https://${agency.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-emerald-600 hover:underline"
                      >
                        🌐 {agency.website}
                      </a>
                      {agency.phone && (
                        <span className="text-sm text-gray-500">📞 {agency.phone}</span>
                      )}
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {agency.description}
                </p>

                <div className="border-t pt-4 mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">✅ الخدمات المقدمة:</h4>
                  <ul className="grid gap-1">
                    {agency.services.map((service, idx) => (
                      <li key={idx} className="text-xs text-gray-500 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0"></span>
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>

                {agency.requirements.length > 0 && (
                  <div className="bg-gray-50 rounded-lg p-3">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">📋 شروط الاستفادة:</h4>
                    <ul className="grid grid-cols-2 gap-1">
                      {agency.requirements.map((req, idx) => (
                        <li key={idx} className="text-xs text-gray-500 flex items-center gap-1">
                          <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* معلومات إضافية */}
        <div className="mt-12 bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-emerald-800 mb-4">📍 كيفية التواصل مع هذه الهيئات</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-emerald-700 mb-2">الحضور الشخصي</h4>
              <p className="text-sm text-emerald-600">توجه لأقرب مكتب في ولايتك مع الوثائق المطلوبة. مكاتب ANEM موجودة في جميع الولايات.</p>
            </div>
            <div>
              <h4 className="font-semibold text-emerald-700 mb-2">عبر الإنترنت</h4>
              <p className="text-sm text-emerald-600">معظم الهيئات توفر خدمات التسجيل والمتابعة عبر مواقعها الرسمية.</p>
            </div>
            <div>
              <h4 className="font-semibold text-emerald-700 mb-2">الخطوط الهاتفية</h4>
              <p className="text-sm text-emerald-600">أرقام مجانية للاستفسار: ANEM (1527)، ANADE (3070)، ANGEM (3071)، CNAS (3020)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
