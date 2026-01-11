export function JobSectors() {
  const sectors = [
    {
      name: 'قطاع المحروقات والطاقة',
      icon: '⛽',
      description: 'القطاع الاستراتيجي الأول في الجزائر. يمثل أكثر من 90% من الصادرات و60% من إيرادات الدولة.',
      companies: ['سوناطراك (SONATRACH)', 'نفطال (NAFTAL)', 'سونلغاز (SONELGAZ)', 'ALNAFT', 'شركات أجنبية شريكة'],
      jobs: ['مهندس بترول', 'مهندس غاز', 'تقني صيانة', 'مهندس كهرباء', 'جيولوجي', 'عامل حفر', 'مهندس HSE'],
      salary: '80,000 - 300,000 دج',
      requirements: 'شهادات هندسية + تكوين متخصص + إتقان الفرنسية/الإنجليزية',
      growth: 'مستقر',
    },
    {
      name: 'قطاع البناء والأشغال العمومية (BTPH)',
      icon: '🏗️',
      description: 'قطاع ديناميكي يستوعب أكثر من 1.5 مليون عامل. مشاريع ضخمة في الإسكان والبنية التحتية.',
      companies: ['COSIDER', 'ETRHB', 'SAPTA', 'شركات خاصة كبرى', 'شركات صينية وتركية'],
      jobs: ['مهندس مدني', 'مهندس معماري', 'رئيس ورشة', 'تقني طبوغرافي', 'عامل بناء ماهر', 'سائق آليات ثقيلة'],
      salary: '40,000 - 150,000 دج',
      requirements: 'شهادة تقنية أو هندسية + خبرة ميدانية',
      growth: 'نمو',
    },
    {
      name: 'قطاع الصحة',
      icon: '🏥',
      description: 'يضم أكثر من 400 مستشفى عمومي وآلاف العيادات الخاصة. طلب متزايد على الكفاءات الطبية.',
      companies: ['المستشفيات الجامعية (CHU)', 'المؤسسات الصحية العمومية (EPH)', 'العيادات الخاصة', 'مخابر التحاليل', 'صناعة الأدوية'],
      jobs: ['طبيب عام', 'طبيب متخصص', 'صيدلي', 'ممرض دولة', 'قابلة', 'تقني أشعة', 'إداري صحي'],
      salary: '60,000 - 250,000 دج',
      requirements: 'شهادة طبية أو شبه طبية معترف بها + خدمة مدنية للأطباء',
      growth: 'نمو عالي',
    },
    {
      name: 'قطاع التربية والتعليم',
      icon: '🎓',
      description: 'أكبر قطاع توظيف في الجزائر. يضم أكثر من 700,000 موظف بين معلمين وأساتذة وإداريين.',
      companies: ['وزارة التربية الوطنية', 'وزارة التعليم العالي', 'المدارس الخاصة', 'مراكز التكوين المهني', 'الجامعات'],
      jobs: ['أستاذ تعليم ابتدائي', 'أستاذ تعليم متوسط', 'أستاذ تعليم ثانوي', 'أستاذ جامعي', 'مستشار توجيه', 'مفتش تربوي'],
      salary: '45,000 - 120,000 دج',
      requirements: 'شهادة ليسانس/ماستر + مسابقة توظيف رسمية',
      growth: 'مستقر',
    },
    {
      name: 'قطاع تكنولوجيا المعلومات والاتصالات',
      icon: '💻',
      description: 'قطاع ناشئ ينمو بسرعة. مبادرات حكومية لدعم الشركات الناشئة والتحول الرقمي.',
      companies: ['اتصالات الجزائر', 'موبيليس', 'جيزي', 'أوريدو', 'شركات ناشئة', 'شركات IT خاصة'],
      jobs: ['مطور برمجيات', 'مهندس شبكات', 'محلل بيانات', 'مصمم UI/UX', 'خبير أمن معلوماتي', 'مدير مشاريع IT'],
      salary: '50,000 - 200,000 دج',
      requirements: 'شهادة في الإعلام الآلي + مهارات تقنية حديثة + لغات برمجة',
      growth: 'نمو سريع',
    },
    {
      name: 'القطاع الصناعي',
      icon: '🏭',
      description: 'يساهم بـ 6% من الناتج المحلي. توجه حكومي لتطوير الصناعة التحويلية وتقليل الاستيراد.',
      companies: ['SNVI (سيارات)', 'ENIE (إلكترونيات)', 'SAIDAL (أدوية)', 'GIPLAIT (حليب)', 'مصانع إسمنت', 'مصانع نسيج'],
      jobs: ['مهندس صناعي', 'تقني إنتاج', 'مسؤول جودة', 'مسؤول صيانة', 'عامل إنتاج', 'مسؤول سلامة'],
      salary: '35,000 - 100,000 دج',
      requirements: 'تكوين تقني أو هندسي + خبرة في بيئة صناعية',
      growth: 'نمو',
    },
    {
      name: 'القطاع البنكي والمالي',
      icon: '🏦',
      description: 'يضم 20 بنك عمومي وخاص، بالإضافة لشركات التأمين والمؤسسات المالية.',
      companies: ['BNA', 'BADR', 'CPA', 'BDL', 'BEA', 'الخليج بنك', 'سوسيتي جنرال', 'SAA (تأمينات)'],
      jobs: ['محاسب', 'مدقق حسابات', 'مستشار مالي', 'صراف بنكي', 'محلل مخاطر', 'مسؤول قروض'],
      salary: '50,000 - 180,000 دج',
      requirements: 'شهادة في المالية/المحاسبة + مسابقة أو طلب توظيف',
      growth: 'مستقر',
    },
    {
      name: 'قطاع الفلاحة والصناعات الغذائية',
      icon: '🌾',
      description: 'يشغل 25% من اليد العاملة. توجه لتحقيق الأمن الغذائي وتطوير الفلاحة الصحراوية.',
      companies: ['OAIC (حبوب)', 'ONAB (أعلاف)', 'ONILEV (خضروات)', 'مزارع خاصة', 'شركات تحويل غذائي'],
      jobs: ['مهندس زراعي', 'تقني فلاحي', 'بيطري', 'مسؤول ري', 'مسؤول مخزون', 'عامل فلاحي ماهر'],
      salary: '30,000 - 90,000 دج',
      requirements: 'شهادة في العلوم الزراعية أو خبرة فلاحية',
      growth: 'نمو',
    },
  ];

  const getGrowthColor = (growth: string) => {
    switch (growth) {
      case 'نمو سريع': return 'bg-green-100 text-green-700';
      case 'نمو عالي': return 'bg-green-100 text-green-700';
      case 'نمو': return 'bg-blue-100 text-blue-700';
      case 'مستقر': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section id="sectors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            قطاعات العمل
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            أهم قطاعات التوظيف في الجزائر
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            اكتشف القطاعات الأكثر طلباً للتوظيف والوظائف المتاحة والرواتب المتوقعة
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {sectors.map((sector, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="text-5xl">{sector.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-gray-800">{sector.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getGrowthColor(sector.growth)}`}>
                      {sector.growth}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{sector.description}</p>
                </div>
              </div>

              <div className="grid gap-3">
                <div>
                  <h4 className="text-xs font-semibold text-gray-700 mb-1">🏢 أهم المؤسسات:</h4>
                  <div className="flex flex-wrap gap-1">
                    {sector.companies.map((company, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                        {company}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-gray-700 mb-1">💼 وظائف متاحة:</h4>
                  <div className="flex flex-wrap gap-1">
                    {sector.jobs.map((job, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded text-xs">
                        {job}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-2 border-t">
                  <div>
                    <span className="text-xs text-gray-500">💰 الراتب المتوقع:</span>
                    <p className="text-sm font-semibold text-emerald-600">{sector.salary}</p>
                  </div>
                  <div className="flex-1">
                    <span className="text-xs text-gray-500">📋 المتطلبات:</span>
                    <p className="text-xs text-gray-600">{sector.requirements}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* نصيحة */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-blue-800 mb-3">💡 نصيحة للباحثين عن عمل</h3>
          <p className="text-blue-700">
            القطاعات الأكثر توظيفاً حالياً هي: التربية والتعليم، البناء والأشغال العمومية، والصحة. 
            قطاع التكنولوجيا ينمو بسرعة ويوفر فرصاً واعدة للشباب المتمكن من المهارات الرقمية.
            <strong> المصدر: تقرير ONS حول التشغيل 2023</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
