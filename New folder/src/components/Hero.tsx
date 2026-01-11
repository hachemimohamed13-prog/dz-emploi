export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 text-white py-20 lg:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Flag Colors */}
          <div className="flex justify-center gap-2 mb-8">
            <div className="w-4 h-16 bg-green-400 rounded-full"></div>
            <div className="w-4 h-16 bg-white rounded-full"></div>
            <div className="w-4 h-16 bg-red-400 rounded-full"></div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            الدليل الرسمي للتوظيف
            <span className="block text-emerald-200">في الجزائر</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-emerald-100 mb-10 max-w-3xl mx-auto leading-relaxed">
            دليلك الشامل للبحث عن فرص العمل في الجزائر، يضم معلومات موثوقة عن الهيئات الحكومية، 
            قطاعات العمل، قانون العمل، ونصائح للحصول على الوظيفة المناسبة
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#agencies"
              className="px-8 py-4 bg-white text-emerald-700 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              ابدأ البحث
            </a>
            <a
              href="#tips"
              className="px-8 py-4 bg-emerald-500/30 backdrop-blur text-white rounded-xl font-bold text-lg hover:bg-emerald-500/50 transition-all border-2 border-white/30"
            >
              نصائح التوظيف
            </a>
          </div>

          {/* Stats - معلومات محدثة 2024 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-emerald-500/30">
            <div>
              <div className="text-4xl font-bold text-white">58</div>
              <div className="text-emerald-200 mt-1">ولاية (تقسيم 2019)</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">11.8%</div>
              <div className="text-emerald-200 mt-1">نسبة البطالة (ONS 2023)</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">20,000 دج</div>
              <div className="text-emerald-200 mt-1">الحد الأدنى للأجر</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">+270</div>
              <div className="text-emerald-200 mt-1">وكالة ANEM</div>
            </div>
          </div>

          {/* مصدر الإحصائيات */}
          <p className="mt-6 text-emerald-300 text-sm">
            المصدر: الديوان الوطني للإحصائيات (ONS) - 2023
          </p>
        </div>
      </div>
    </section>
  );
}
