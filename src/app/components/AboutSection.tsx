import { BookOpen, Award, Users, Zap, CheckCircle } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    color: "#0F54EF",
    bg: "#EBF2FF",
    title: "دروس مرتبة ومنظمة",
    desc: "أكثر من 700 فيديو مسجل مرتب بطريقة تساعدك على المراجعة بسهولة وبدون تشتت",
  },
  {
    icon: Award,
    color: "#D97706",
    bg: "#FEF3C7",
    title: "محتوى حصري لمنصة سين",
    desc: "دروس ومحتوى تعليمي حصري لا تجده في أي مكان آخر، مصمم خصيصاً لتلاميذ الباك والبيام",
  },
  {
    icon: Users,
    color: "#0284C7",
    bg: "#E0F2FE",
    title: "أساتذة ذوو خبرة عالية",
    desc: "نخبة من الأساتذة المتمرسين الذين يقدمون الدروس بأسلوب مبسط وواضح",
  },
  {
    icon: Zap,
    color: "#059669",
    bg: "#D1FAE5",
    title: "مراجعة سهلة وفعّالة",
    desc: "ابدأ المراجعة في أي وقت ومن أي مكان على هاتفك أو حاسوبك، بسرعة وكفاءة",
  },
];

const keyPoints = [
  "مخصصة لتلاميذ الباك والبيام في الجزائر",
  "دروس مبسطة عالية الجودة",
  "تمارين تطبيقية متنوعة",
  "حلول امتحانات السنوات السابقة",
  "متاحة على الأندرويد والآيفون والحاسوب",
  "اشتراك مدى الحياة بدون تجديد",
];

export function AboutSection() {
  return (
    <section id="about" dir="rtl" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-2 rounded-full text-sm font-bold mb-4"
            style={{ background: "#EBF2FF", color: "#0F54EF", fontFamily: "'Cairo', sans-serif" }}
          >
            حول المنصة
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
            ما هي منصة <span style={{ color: "#0F54EF" }}>سين</span>؟
          </h2>
          <p
            className="text-gray-500 max-w-2xl mx-auto"
            style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1.1rem", lineHeight: 1.8 }}
          >
            سين هي منصة تعليمية جزائرية مصممة خصيصاً لمساعدة تلاميذ السنة الثالثة ثانوي (الباك) وتلاميذ التعليم المتوسط (البيام) على المراجعة بشكل أسهل وأكثر فعالية.
          </p>
        </div>

        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: Key points */}
          <div
            className="rounded-3xl p-8 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #030C1F, #051640, #0F54EF)" }}
          >
            {/* Decorative circle */}
            <div
              className="absolute -top-10 -left-10 w-48 h-48 rounded-full opacity-20"
              style={{ background: "radial-gradient(circle, #93C5FD, transparent)" }}
            />
            <div className="relative z-10">
              <div
                className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 mb-6"
                style={{ background: "#F59E0B" }}
              >
                <span
                  className="text-3xl font-black"
                  style={{ fontFamily: "'Cairo', sans-serif", color: "#0A0A0A" }}
                >
                  سين
                </span>
                <span
                  className="text-sm font-bold"
                  style={{ fontFamily: "'Cairo', sans-serif", color: "#78350F" }}
                >
                  سبيلك للنجاح
                </span>
              </div>
              <h3
                className="text-white mb-6"
                style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1.5rem", fontWeight: 700 }}
              >
                كل ما تحتاجه للنجاح في مكان واحد
              </h3>
              <div className="space-y-3">
                {keyPoints.map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(255,255,255,0.2)" }}
                    >
                      <CheckCircle className="text-white" size={14} />
                    </div>
                    <span
                      className="text-blue-100"
                      style={{ fontFamily: "'Cairo', sans-serif", fontSize: "0.95rem" }}
                    >
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* BAC & BEM badges */}
              <div className="flex gap-3 mt-8">
                <div
                  className="flex-1 text-center py-3 rounded-2xl"
                  style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.15)" }}
                >
                  <p
                    className="text-white font-black text-xl"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    الباك
                  </p>
                  <p
                    className="text-blue-200 text-xs"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    3ème A.S
                  </p>
                </div>
                <div
                  className="flex-1 text-center py-3 rounded-2xl"
                  style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.15)" }}
                >
                  <p
                    className="text-white font-black text-xl"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    البيام
                  </p>
                  <p
                    className="text-blue-200 text-xs"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    BEM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-5 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1 bg-white"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: feature.bg }}
                  >
                    <Icon style={{ color: feature.color }} size={24} />
                  </div>
                  <h4
                    className="font-bold mb-2"
                    style={{ fontFamily: "'Cairo', sans-serif", color: "#0A0A0A", fontSize: "1rem" }}
                  >
                    {feature.title}
                  </h4>
                  <p
                    className="text-gray-500"
                    style={{ fontFamily: "'Cairo', sans-serif", fontSize: "0.85rem", lineHeight: 1.7 }}
                  >
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
