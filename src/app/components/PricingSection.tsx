import { CheckCircle2, Infinity, Lock, Zap } from "lucide-react";

const features = [
  "وصول كامل لجميع الدروس المسجلة",
  "تمارين تطبيقية لجميع المواد",
  "حلول امتحانات السنوات الماضية",
  "محتوى حصري لمنصة سين",
  "دروس باك + بيام",
  "متاح على الأندرويد والآيفون والحاسوب",
  "اشتراك غير محدود زمنياً",
  "تحديثات ودروس جديدة مستمرة",
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      dir="rtl"
      className="py-20"
      style={{ background: "#F9FAFB" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-2 rounded-full text-sm font-bold mb-4"
            style={{ background: "#0F54EF", color: "white", fontFamily: "'Cairo', sans-serif" }}
          >
            🎉 عرض استثنائي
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
            سعر <span style={{ color: "#0F54EF" }}>واحد</span> — وصول كامل إلى الأبد
          </h2>
          <p
            className="text-gray-500 max-w-xl mx-auto"
            style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1.05rem", lineHeight: 1.8 }}
          >
            لا اشتراكات شهرية، لا تجديد — ادفع مرة واحدة واستمتع بالوصول الكامل إلى جميع المحتويات بدون حدود زمنية
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-center max-w-5xl mx-auto">
          {/* Left Info Cards */}
          <div className="lg:col-span-2 space-y-4">
            <div
              className="p-5 rounded-2xl flex items-center gap-4 bg-white"
              style={{ border: "1px solid #BFDBFE" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "#EBF2FF" }}
              >
                <Infinity style={{ color: "#0F54EF" }} size={22} />
              </div>
              <div>
                <h4
                  className="font-black"
                  style={{ fontFamily: "'Cairo', sans-serif", color: "#0A0A0A" }}
                >
                  اشتراك غير محدود
                </h4>
                <p
                  className="text-gray-500 text-sm"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  ادفع مرة واحدة فقط — بلا قيود زمنية
                </p>
              </div>
            </div>

            <div
              className="p-5 rounded-2xl flex items-center gap-4 bg-white"
              style={{ border: "1px solid #FCD34D" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "#FEF3C7" }}
              >
                <Lock style={{ color: "#D97706" }} size={22} />
              </div>
              <div>
                <h4
                  className="font-black"
                  style={{ fontFamily: "'Cairo', sans-serif", color: "#0A0A0A" }}
                >
                  وصول كامل وفوري
                </h4>
                <p
                  className="text-gray-500 text-sm"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  جميع الدروس والمحتوى متاح فور الاشتراك
                </p>
              </div>
            </div>

            <div
              className="p-5 rounded-2xl flex items-center gap-4 bg-white"
              style={{ border: "1px solid #6EE7B7" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "#D1FAE5" }}
              >
                <Zap style={{ color: "#059669" }} size={22} />
              </div>
              <div>
                <h4
                  className="font-black"
                  style={{ fontFamily: "'Cairo', sans-serif", color: "#0A0A0A" }}
                >
                  تحديثات مستمرة
                </h4>
                <p
                  className="text-gray-500 text-sm"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  دروس وتمارين جديدة تضاف باستمرار
                </p>
              </div>
            </div>
          </div>

          {/* Main Pricing Card */}
          <div className="lg:col-span-3 relative">
            {/* Popular badge */}
            <div
              className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 px-6 py-2 rounded-full text-white font-bold text-sm shadow-lg"
              style={{
                background: "linear-gradient(135deg, #F59E0B, #D97706)",
                fontFamily: "'Cairo', sans-serif",
              }}
            >
              🌟 الاشتراك الأمثل
            </div>

            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              style={{ border: "2px solid #0F54EF" }}
            >
              {/* Card header */}
              <div
                className="p-8 text-center relative overflow-hidden"
                style={{ background: "linear-gradient(135deg, #030C1F, #051640, #0F54EF)" }}
              >
                <div
                  className="absolute -top-10 -right-10 w-48 h-48 rounded-full opacity-15"
                  style={{ background: "radial-gradient(circle, #60A5FA, transparent)" }}
                />
                <div
                  className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full opacity-10"
                  style={{ background: "radial-gradient(circle, #F59E0B, transparent)" }}
                />

                <div className="relative z-10">
                  <h3
                    className="text-white/80 mb-3"
                    style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1rem" }}
                  >
                    اشتراك كامل في منصة سين
                  </h3>

                  {/* Price */}
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span
                      className="font-black text-white"
                      style={{
                        fontFamily: "'Cairo', sans-serif",
                        fontSize: "clamp(3rem, 8vw, 5rem)",
                        lineHeight: 1,
                      }}
                    >
                      1500
                    </span>
                    <div className="text-right">
                      <p
                        className="font-black text-xl"
                        style={{ color: "#F59E0B", fontFamily: "'Cairo', sans-serif" }}
                      >
                        دج
                      </p>
                      <p
                        className="text-white/60 text-xs"
                        style={{ fontFamily: "'Cairo', sans-serif" }}
                      >
                        فقط
                      </p>
                    </div>
                  </div>

                  <div
                    className="inline-block px-4 py-2 rounded-full mt-2"
                    style={{
                      background: "rgba(245, 158, 11, 0.2)",
                      border: "1px solid rgba(245, 158, 11, 0.4)",
                    }}
                  >
                    <span
                      className="font-bold text-sm"
                      style={{ color: "#FCD34D", fontFamily: "'Cairo', sans-serif" }}
                    >
                      ✨ دفعة واحدة — اشتراك دائم بدون انتهاء
                    </span>
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div className="p-8 bg-white">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5">
                      <CheckCircle2 size={16} className="flex-shrink-0" style={{ color: "#0F54EF" }} />
                      <span
                        className="text-gray-700 text-sm"
                        style={{ fontFamily: "'Cairo', sans-serif" }}
                      >
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://order.siine.dz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-4 rounded-2xl font-black text-white transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      background: "#0F54EF",
                      fontFamily: "'Cairo', sans-serif",
                      fontSize: "1.05rem",
                      boxShadow: "0 4px 20px rgba(15,84,239,0.4)",
                    }}
                  >
                    اشترك الآن بـ 1500 دج
                  </a>
                  <a
                    href="https://school.siine.net/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-4 rounded-2xl font-bold transition-colors"
                    style={{
                      border: "2px solid #BFDBFE",
                      color: "#0F54EF",
                      fontFamily: "'Cairo', sans-serif",
                      fontSize: "1rem",
                    }}
                  >
                    سجل مجاناً أولاً
                  </a>
                </div>

                {/* Guarantee */}
                <p
                  className="text-center text-gray-400 text-xs mt-4"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  🔒 عملية دفع آمنة ومضمونة
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
