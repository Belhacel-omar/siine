import { PlayCircle, PenTool, FileText } from "lucide-react";

const contentTypes = [
  {
    icon: PlayCircle,
    emoji: "🎬",
    title: "الدروس",
    titleFr: "Les Cours",
    color: "#0F54EF",
    bg: "#0F54EF",
    lightBg: "#EBF2FF",
    desc: "أكثر من 700 فيديو مسجل لجميع المواد، مرتبة بشكل منهجي لتسهل عليك المراجعة بخطوات واضحة ومتسلسلة.",
    features: [
      "فيديوهات عالية الجودة HD",
      "مرتبة حسب المنهج الرسمي",
      "شرح مبسط وواضح",
      "يمكن إعادة المشاهدة في أي وقت",
    ],
    badge: "+700 فيديو",
  },
  {
    icon: PenTool,
    emoji: "✏️",
    title: "التمارين",
    titleFr: "Les Exercices",
    color: "#D97706",
    bg: "#D97706",
    lightBg: "#FEF3C7",
    desc: "تمارين تطبيقية متنوعة لكل درس تساعدك على تعزيز الفهم وتقوية مهاراتك في حل المسائل والتمارين.",
    features: [
      "تمارين متدرجة الصعوبة",
      "تغطي جميع أنواع الأسئلة",
      "مع التصحيح المفصل",
      "مناسبة لمستوى الباك والبيام",
    ],
    badge: "تمارين متنوعة",
  },
  {
    icon: FileText,
    emoji: "📄",
    title: "حلول الامتحانات السابقة",
    titleFr: "Corrections des Examens",
    color: "#0284C7",
    bg: "#0284C7",
    lightBg: "#E0F2FE",
    desc: "حلول مفصلة لامتحانات السنوات الماضية تساعدك على التعرف على نوعية الأسئلة وطريقة الإجابة الصحيحة.",
    features: [
      "امتحانات السنوات السابقة",
      "حلول نموذجية مفصلة",
      "تغطي جميع الشعب",
      "محدثة باستمرار",
    ],
    badge: "امتحانات سابقة",
  },
];

export function ContentSection() {
  return (
    <section id="content" dir="rtl" className="py-20" style={{ background: "#F9FAFB" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-2 rounded-full text-sm font-bold mb-4"
            style={{ background: "#EBF2FF", color: "#0F54EF", fontFamily: "'Cairo', sans-serif" }}
          >
            محتوى المنصة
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
            ماذا ستجد <span style={{ color: "#0F54EF" }}>داخل سين</span>؟
          </h2>
          <p
            className="text-gray-500 max-w-xl mx-auto"
            style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1.05rem", lineHeight: 1.8 }}
          >
            كل ما يحتاجه التلميذ للمراجعة بنجاح في مكان واحد منظم وسهل الاستخدام
          </p>
        </div>

        {/* Content Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {contentTypes.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-400 hover:-translate-y-2 bg-white"
                style={{ border: "1px solid #E5E7EB" }}
              >
                {/* Card Header */}
                <div
                  className="p-8 text-right relative overflow-hidden"
                  style={{ background: item.bg }}
                >
                  {/* Decoration */}
                  <div
                    className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-20"
                    style={{ background: "rgba(255,255,255,0.5)" }}
                  />
                  <div
                    className="absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-10"
                    style={{ background: "rgba(255,255,255,0.8)" }}
                  />

                  <div className="relative z-10">
                    <span
                      className="inline-block bg-white/20 text-white text-xs px-3 py-1 rounded-full mb-4"
                      style={{ fontFamily: "'Cairo', sans-serif" }}
                    >
                      {item.badge}
                    </span>
                    <div className="text-5xl mb-3">{item.emoji}</div>
                    <h3
                      className="text-white mb-1"
                      style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1.4rem", fontWeight: 800 }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-white/70 text-sm"
                      style={{ fontFamily: "'Cairo', sans-serif" }}
                    >
                      {item.titleFr}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 bg-white">
                  <p
                    className="text-gray-600 mb-5 leading-relaxed"
                    style={{ fontFamily: "'Cairo', sans-serif", fontSize: "0.9rem" }}
                  >
                    {item.desc}
                  </p>

                  <div className="space-y-2.5">
                    {item.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: item.lightBg }}
                        >
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ background: item.color }}
                          />
                        </div>
                        <span
                          className="text-gray-700 text-sm"
                          style={{ fontFamily: "'Cairo', sans-serif" }}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
