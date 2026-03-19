export function AppSection() {
  return (
    <section id="app" dir="rtl" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-2 rounded-full text-sm font-bold mb-4"
            style={{ background: "#EBF2FF", color: "#0F54EF", fontFamily: "'Cairo', sans-serif" }}
          >
            متاح في كل مكان
          </span>
          <h2
            className="mb-4"
            style={{
              fontFamily: "'Cairo', sans-serif",
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 800,
              color: "#0A0A0A",
            }}
          >
            راجع من أي جهاز <span style={{ color: "#0F54EF" }}>في أي وقت</span>
          </h2>
          <p
            className="text-gray-500 max-w-xl mx-auto"
            style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1.05rem", lineHeight: 1.8 }}
          >
            سين متاحة على جميع الأجهزة — هاتفك أو جهازك اللوحي أو حاسوبك
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Device mockups */}
          <div className="relative flex justify-center">
            <div className="relative">
              {/* Desktop mockup */}
              <div
                className="rounded-2xl p-3 shadow-xl"
                style={{
                  background: "#0A0F1A",
                  border: "2px solid rgba(15,84,239,0.25)",
                  width: "380px",
                }}
              >
                <div className="flex gap-1.5 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
                </div>
                <div
                  className="rounded-xl"
                  style={{ background: "#F9FAFB", minHeight: "220px", padding: "16px" }}
                  dir="rtl"
                >
                  {/* Siine UI mockup */}
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="flex items-center gap-1.5 rounded-lg px-3 py-1"
                      style={{ background: "#EBF2FF" }}
                    >
                      <span
                        className="text-xs font-semibold"
                        style={{ color: "#0F54EF", fontFamily: "'Cairo', sans-serif" }}
                      >
                        سجل الدخول
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-6 h-6 rounded-md flex items-center justify-center"
                        style={{ background: "#0F54EF" }}
                      >
                        <span className="text-white text-xs font-black">س</span>
                      </div>
                      <span
                        className="text-sm font-black"
                        style={{ color: "#0A0A0A", fontFamily: "'Cairo', sans-serif" }}
                      >
                        سين
                      </span>
                    </div>
                  </div>

                  {/* Hero mini */}
                  <div
                    className="rounded-xl p-4 mb-3 text-right"
                    style={{ background: "linear-gradient(135deg, #030C1F, #0F54EF)" }}
                  >
                    <p
                      className="text-xs font-black"
                      style={{ color: "#F59E0B", fontFamily: "'Cairo', sans-serif" }}
                    >
                      سين سبيلك للنجاح
                    </p>
                    <p
                      className="text-white/70 text-xs mt-1"
                      style={{ fontFamily: "'Cairo', sans-serif" }}
                    >
                      راجع الباك والبيام معنا
                    </p>
                    <div className="flex gap-1 mt-2">
                      <div
                        className="px-2 py-0.5 rounded-md text-xs font-bold"
                        style={{ background: "#0F54EF", color: "white", fontFamily: "'Cairo', sans-serif" }}
                      >
                        اشترك
                      </div>
                      <div
                        className="px-2 py-0.5 rounded-md text-xs text-white border border-white/30"
                        style={{ fontFamily: "'Cairo', sans-serif" }}
                      >
                        سجل
                      </div>
                    </div>
                  </div>

                  {/* Subject pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {["📐 رياضيات", "⚗️ فيزياء", "🧬 علوم", "📖 عربية"].map((s) => (
                      <span
                        key={s}
                        className="text-xs px-2 py-1 rounded-full"
                        style={{ background: "#EBF2FF", color: "#0F54EF", fontFamily: "'Cairo', sans-serif" }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-1.5 h-2 rounded-b-xl" style={{ background: "#050A14" }} />
              </div>
              <div
                className="mx-auto h-3 w-3/4 rounded-b-xl"
                style={{ background: "#030712", opacity: 0.7 }}
              />

              {/* Mobile mockup floating */}
              <div
                className="absolute -left-16 top-8 rounded-3xl p-2 shadow-2xl"
                style={{
                  background: "#0A0F1A",
                  border: "2px solid rgba(15,84,239,0.3)",
                  width: "100px",
                }}
              >
                <div className="w-8 h-1 bg-gray-600 rounded-full mx-auto mb-2" />
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{ background: "#F9FAFB", minHeight: "160px" }}
                  dir="rtl"
                >
                  <div
                    className="p-2"
                    style={{ background: "#0F54EF", minHeight: "45px" }}
                  >
                    <div
                      className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center mx-auto mt-1"
                    >
                      <span className="text-white text-xs font-black">س</span>
                    </div>
                  </div>
                  <div className="p-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-full h-3 rounded mb-1.5"
                        style={{ background: i % 2 === 0 ? "#EBF2FF" : "#DBEAFE" }}
                      />
                    ))}
                    <div
                      className="w-full h-7 rounded-lg mt-2"
                      style={{ background: "#0F54EF" }}
                    />
                  </div>
                </div>
                <div className="flex justify-center mt-1.5">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: "#050A14" }}
                  >
                    <div className="w-4 h-4 rounded-full border border-gray-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Platform cards */}
          <div className="space-y-5">
            {[
              {
                icon: "🤖",
                nameAr: "أندرويد",
                desc: "حمّل تطبيق سين على هاتفك الأندرويد وراجع في أي مكان وفي أي وقت",
                color: "#059669",
                bg: "#D1FAE5",
                badge: "Google Play",
              },
              {
                icon: "🍎",
                nameAr: "آيفون",
                desc: "متاح على متجر App Store لمستخدمي iPhone وiPad",
                color: "#0F54EF",
                bg: "#EBF2FF",
                badge: "App Store",
              },
              {
                icon: "💻",
                nameAr: "الحاسوب",
                desc: "استخدم المنصة مباشرة من متصفحك على أي حاسوب أو لابتوب بدون تحميل",
                color: "#0A0A0A",
                bg: "#F3F4F6",
                badge: "الموقع الإلكتروني",
              },
            ].map((item) => (
              <div
                key={item.nameAr}
                className="flex items-center gap-5 p-5 rounded-2xl border border-gray-100 hover:shadow-md transition-all duration-300 bg-white"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                  style={{ background: item.bg }}
                >
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4
                      className="font-black"
                      style={{ fontFamily: "'Cairo', sans-serif", color: "#0A0A0A", fontSize: "1rem" }}
                    >
                      {item.nameAr}
                    </h4>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-semibold"
                      style={{ background: item.bg, color: item.color, fontFamily: "'Cairo', sans-serif" }}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p
                    className="text-gray-500 text-sm"
                    style={{ fontFamily: "'Cairo', sans-serif", lineHeight: 1.6 }}
                  >
                    {item.desc}
                  </p>
                </div>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: item.bg }}
                >
                  <span style={{ color: item.color, fontSize: "1rem" }}>←</span>
                </div>
              </div>
            ))}

            <a
              href="https://school.siine.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-4 rounded-2xl font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              style={{
                background: "#0F54EF",
                fontFamily: "'Cairo', sans-serif",
                fontSize: "1rem",
                boxShadow: "0 4px 16px rgba(15,84,239,0.3)",
              }}
            >
              ابدأ الاستخدام الآن 🚀
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
