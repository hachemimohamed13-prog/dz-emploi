export function Footer() {
  const governmentLinks = [
    { name: 'الوكالة الوطنية للتشغيل (ANEM)', url: 'https://www.anem.dz' },
    { name: 'الوكالة الوطنية لدعم المقاولاتية (ANADE)', url: 'https://www.anade.dz' },
    { name: 'الوكالة الوطنية للقرض المصغر (ANGEM)', url: 'https://www.angem.dz' },
    { name: 'صندوق التأمينات الاجتماعية (CNAS)', url: 'https://www.cnas.dz' },
    { name: 'وزارة العمل', url: 'https://www.mtess.gov.dz' },
  ];

  const usefulLinks = [
    { name: 'بوابة الوظيف العمومي', url: 'https://www.concours-fonction-publique.gov.dz' },
    { name: 'الجريدة الرسمية', url: 'https://www.joradp.dz' },
    { name: 'الديوان الوطني للإحصائيات', url: 'https://www.ons.dz' },
    { name: 'بوابة الحالة المدنية', url: 'https://etatcivil.interieur.gov.dz' },
    { name: 'وزارة العدل', url: 'https://www.moj.gov.dz' },
  ];

  const jobPlatforms = [
    { name: 'Emploitic', url: 'https://www.emploitic.com' },
    { name: 'Emploi Partner', url: 'https://www.emploipartner.com' },
    { name: 'LinkedIn الجزائر', url: 'https://www.linkedin.com/jobs/jobs-in-algeria' },
    { name: 'Ouedkniss Emploi', url: 'https://www.ouedkniss.com/emploi_offres' },
  ];

  const legalReferences = [
    'القانون رقم 90-11 المتعلق بعلاقات العمل',
    'القانون رقم 83-11 المتعلق بالتأمينات الاجتماعية',
    'المرسوم التنفيذي 90-259 المتعلق بـ ANEM',
    'المرسوم التنفيذي 22-294 (SNMG 2022)',
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold">دليل التوظيف</h3>
                <p className="text-gray-400 text-sm">الجمهورية الجزائرية الديمقراطية الشعبية</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 text-sm">
              دليل شامل ومجاني للباحثين عن عمل في الجزائر. يجمع معلومات موثوقة من المصادر الرسمية 
              حول الهيئات الحكومية، قطاعات العمل، قانون العمل، ونصائح عملية للتوظيف.
            </p>
            <div className="flex gap-2">
              <div className="w-8 h-12 bg-green-500 rounded"></div>
              <div className="w-8 h-12 bg-white rounded flex items-center justify-center">
                <span className="text-red-600 text-lg">☪</span>
              </div>
              <div className="w-8 h-12 bg-red-500 rounded"></div>
            </div>
          </div>

          {/* الهيئات الحكومية */}
          <div>
            <h4 className="text-lg font-bold mb-6">🏛️ الهيئات الحكومية</h4>
            <ul className="space-y-3">
              {governmentLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-emerald-400 transition-colors flex items-center gap-2 text-sm"
                  >
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* روابط مفيدة */}
          <div>
            <h4 className="text-lg font-bold mb-6">🔗 روابط مفيدة</h4>
            <ul className="space-y-3">
              {usefulLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-emerald-400 transition-colors flex items-center gap-2 text-sm"
                  >
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="text-lg font-bold mb-4 mt-8">💼 منصات التوظيف</h4>
            <ul className="space-y-2">
              {jobPlatforms.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-emerald-400 transition-colors flex items-center gap-2 text-sm"
                  >
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* المراجع القانونية */}
          <div>
            <h4 className="text-lg font-bold mb-6">📚 المراجع القانونية</h4>
            <ul className="space-y-3">
              {legalReferences.map((ref, index) => (
                <li key={index} className="text-gray-400 text-sm flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0"></span>
                  {ref}
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-gray-800 rounded-xl">
              <h4 className="font-bold text-amber-400 mb-2">⚠️ تنويه</h4>
              <p className="text-gray-400 text-xs leading-relaxed">
                المعلومات المقدمة في هذا الدليل للأغراض التوعوية فقط. 
                يُرجى دائماً التحقق من المصادر الرسمية للحصول على المعلومات المحدثة.
              </p>
            </div>
          </div>
        </div>

        {/* أرقام الاتصال */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="bg-gray-800 rounded-xl p-6 mb-8">
            <h4 className="font-bold text-white mb-4 text-center">📞 أرقام مجانية للاستفسار</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-emerald-400">1527</p>
                <p className="text-gray-400 text-sm">ANEM</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-400">3070</p>
                <p className="text-gray-400 text-sm">ANADE</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-400">3071</p>
                <p className="text-gray-400 text-sm">ANGEM</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-400">3020</p>
                <p className="text-gray-400 text-sm">CNAS</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 دليل التوظيف في الجزائر. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-gray-500 text-xs">آخر تحديث: 2024</span>
              <span className="text-gray-500 text-xs">|</span>
              <span className="text-gray-500 text-xs">المصادر: ONS, ANEM, MTESS</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
