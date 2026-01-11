export function DocumentsRequired() {
  const documents = [
    {
      category: 'الوثائق الأساسية للهوية',
      icon: '📋',
      color: 'blue',
      items: [
        { name: 'بطاقة التعريف الوطنية البيومترية', description: 'نسخة سارية المفعول + نسخ مصادق عليها', validity: 'سارية', where: 'البلدية' },
        { name: 'شهادة الميلاد رقم 12', description: 'تُستخرج من البلدية أو عبر الإنترنت', validity: 'أقل من 3 أشهر', where: 'البلدية / etatcivil.interieur.gov.dz' },
        { name: 'شهادة الإقامة', description: 'تثبت عنوان السكن الحالي', validity: 'أقل من 3 أشهر', where: 'البلدية' },
        { name: 'صور شمسية بيومترية', description: 'بخلفية بيضاء، نظرة أمامية', validity: '-', where: 'مصور معتمد' },
      ],
    },
    {
      category: 'الوثائق الدراسية والمؤهلات',
      icon: '🎓',
      color: 'green',
      items: [
        { name: 'شهادة البكالوريا', description: 'النسخة الأصلية + نسخ مصادق عليها', validity: 'دائمة', where: 'الديوان الوطني للامتحانات' },
        { name: 'شهادة التخرج الجامعية', description: 'ليسانس، ماستر، دكتوراه حسب الحالة', validity: 'دائمة', where: 'الجامعة' },
        { name: 'كشوف النقاط', description: 'جميع السنوات الدراسية مصادق عليها', validity: 'دائمة', where: 'المؤسسة التعليمية' },
        { name: 'شهادات التكوين المهني', description: 'CAP, BEP, BTS, Attestations', validity: 'دائمة', where: 'مركز التكوين' },
        { name: 'معادلة الشهادات الأجنبية', description: 'إلزامية للشهادات من الخارج', validity: 'دائمة', where: 'وزارة التعليم العالي' },
      ],
    },
    {
      category: 'وثائق الخبرة المهنية',
      icon: '💼',
      color: 'amber',
      items: [
        { name: 'شهادات العمل', description: 'من كل أصحاب العمل السابقين', validity: 'دائمة', where: 'صاحب العمل السابق' },
        { name: 'كشف مسار التأمين (CNAS)', description: 'يثبت فترات العمل المصرح بها', validity: 'حديث', where: 'CNAS / chifadz.cnas.dz' },
        { name: 'السيرة الذاتية (CV)', description: 'محدثة ومنظمة بشكل احترافي', validity: '-', where: '-' },
        { name: 'رسائل التوصية', description: 'من مشرفين أو زملاء سابقين (اختياري)', validity: '-', where: '-' },
      ],
    },
    {
      category: 'الوثائق الخاصة بالوظيف العمومي',
      icon: '🏛️',
      color: 'indigo',
      items: [
        { name: 'شهادة الجنسية الجزائرية', description: 'إلزامية للوظائف السيادية', validity: 'أقل من سنة', where: 'المحكمة' },
        { name: 'صحيفة السوابق العدلية رقم 03', description: 'تثبت عدم وجود سوابق جنائية', validity: 'أقل من 3 أشهر', where: 'المحكمة / moj.gov.dz' },
        { name: 'شهادة الوضعية تجاه الخدمة الوطنية', description: 'للذكور فوق 19 سنة', validity: 'حسب الوضعية', where: 'الدائرة العسكرية' },
        { name: 'الشهادة الطبية للتوظيف', description: 'تثبت اللياقة البدنية للعمل', validity: 'أقل من 3 أشهر', where: 'طبيب معتمد' },
        { name: 'شهادة التسجيل في ANEM', description: 'بطاقة باحث عن عمل', validity: 'سارية', where: 'ANEM' },
      ],
    },
    {
      category: 'وثائق إضافية حسب التخصص',
      icon: '📑',
      color: 'purple',
      items: [
        { name: 'رخصة السياقة', description: 'لوظائف تتطلب القيادة', validity: 'سارية', where: 'مصالح رخص السياقة' },
        { name: 'شهادة الكفاءة المهنية (CAP)', description: 'لبعض المهن التقنية', validity: 'دائمة', where: 'مركز التكوين' },
        { name: 'رخصة مهنية', description: 'للأطباء، المحامين، المهندسين...', validity: 'سارية', where: 'النقابة المهنية' },
        { name: 'شهادات اللغات', description: 'DELF, DALF, TOEFL, IELTS', validity: 'حسب الشهادة', where: 'مراكز الامتحان' },
      ],
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      blue: { bg: 'bg-blue-600', text: 'text-blue-600', border: 'border-blue-200' },
      green: { bg: 'bg-emerald-600', text: 'text-emerald-600', border: 'border-emerald-200' },
      amber: { bg: 'bg-amber-600', text: 'text-amber-600', border: 'border-amber-200' },
      indigo: { bg: 'bg-indigo-600', text: 'text-indigo-600', border: 'border-indigo-200' },
      purple: { bg: 'bg-purple-600', text: 'text-purple-600', border: 'border-purple-200' },
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="documents" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-semibold mb-4">
            الملف الإداري
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            الوثائق المطلوبة للتوظيف
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            قائمة شاملة بجميع الوثائق التي قد تحتاجها للتقدم لوظيفة في القطاع العام أو الخاص
          </p>
        </div>

        <div className="space-y-8">
          {documents.map((category, index) => {
            const colorClasses = getColorClasses(category.color);
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden border ${colorClasses.border}`}
              >
                <div className={`${colorClasses.bg} text-white p-4`}>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{category.icon}</span>
                    <h3 className="text-xl font-bold">{category.category}</h3>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-right py-2 px-3 text-sm font-semibold text-gray-700">الوثيقة</th>
                          <th className="text-right py-2 px-3 text-sm font-semibold text-gray-700">الوصف</th>
                          <th className="text-right py-2 px-3 text-sm font-semibold text-gray-700">الصلاحية</th>
                          <th className="text-right py-2 px-3 text-sm font-semibold text-gray-700">مكان الاستخراج</th>
                        </tr>
                      </thead>
                      <tbody>
                        {category.items.map((item, idx) => (
                          <tr key={idx} className="border-b last:border-b-0 hover:bg-gray-50">
                            <td className="py-3 px-3">
                              <div className="flex items-center gap-2">
                                <span className={`w-2 h-2 ${colorClasses.bg} rounded-full`}></span>
                                <span className="font-medium text-gray-800 text-sm">{item.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-3 text-sm text-gray-600">{item.description}</td>
                            <td className="py-3 px-3">
                              <span className={`px-2 py-1 rounded text-xs font-medium ${
                                item.validity === 'دائمة' ? 'bg-green-100 text-green-700' :
                                item.validity === '-' ? 'bg-gray-100 text-gray-500' :
                                'bg-amber-100 text-amber-700'
                              }`}>
                                {item.validity}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-sm text-gray-600">{item.where}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* خدمات إلكترونية */}
        <div className="mt-12 bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-emerald-800 mb-4">🌐 خدمات استخراج الوثائق عبر الإنترنت</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="https://etatcivil.interieur.gov.dz" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center">
              <p className="font-semibold text-gray-800">شهادة الميلاد</p>
              <p className="text-xs text-emerald-600">etatcivil.interieur.gov.dz</p>
            </a>
            <a href="https://www.moj.gov.dz" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center">
              <p className="font-semibold text-gray-800">صحيفة السوابق</p>
              <p className="text-xs text-emerald-600">moj.gov.dz</p>
            </a>
            <a href="https://chifadz.cnas.dz" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center">
              <p className="font-semibold text-gray-800">كشف التأمين</p>
              <p className="text-xs text-emerald-600">chifadz.cnas.dz</p>
            </a>
            <a href="https://www.anem.dz" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center">
              <p className="font-semibold text-gray-800">تسجيل ANEM</p>
              <p className="text-xs text-emerald-600">anem.dz</p>
            </a>
          </div>
        </div>

        {/* ملاحظات مهمة */}
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-amber-800 text-lg mb-2">نصائح مهمة</h4>
              <ul className="text-amber-700 space-y-2 text-sm">
                <li>• <strong>المصادقة:</strong> النسخ المصادق عليها تتم في البلدية أو الدائرة (مجانية أو برسوم رمزية)</li>
                <li>• <strong>النسخ الاحتياطية:</strong> احتفظ دائماً بنسخ رقمية (PDF) من جميع وثائقك</li>
                <li>• <strong>الصلاحية:</strong> تحقق من صلاحية الوثائق قبل كل تقديم (3 أشهر عادةً للوثائق الإدارية)</li>
                <li>• <strong>الترجمة:</strong> الوثائق بلغة أجنبية قد تتطلب ترجمة معتمدة من مترجم محلف</li>
                <li>• <strong>التحضير المسبق:</strong> جهّز ملفك الكامل مسبقاً لتكون جاهزاً عند ظهور أي فرصة</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
