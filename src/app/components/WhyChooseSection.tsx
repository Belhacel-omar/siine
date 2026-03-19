import { Video, Shield, Smartphone, Globe, Sparkles, Users } from "lucide-react";

const stats = [
  { value: "+5000", label: "مستخدم نشط", sublabel: "طالب يثق في سين", emoji: "👥" },
  { value: "+700", label: "فيديو مسجل", sublabel: "محتوى تعليمي متكامل", emoji: "🎬" },
  { value: "100%", label: "محتوى حصري", sublabel: "لا تجده في مكان آخر", emoji: "⭐" },
  { value: "24/7", label: "وصول مستمر", sublabel: "راجع في أي وقت", emoji: "🔓" },
];

const features = [
  {
    icon: Video,
    color: "#0F54EF",
    bg: "#EBF2FF",
    title: "أكثر من 700 فيديو مسجل",
    desc: "كل الدروس مرتبة بطريقة تساعد على المراجعة بسهولة وفي وقت أقل",
  },
  {
    icon: Sparkles,
    color: "#D97706",
    bg: "#FEF3C7",
    title: "دروس حصرية لمنصة سين",
    desc: "محتوى فريد ومميز لا تجده في أي منصة أخرى، مصمم خصيصاً لبرامج الجزائر",
  },
  {
    icon: Users,
    color: "#059669",
    bg: "#D1FAE5",
    title: "أساتذة ذوو خبرة عالية",
    desc: "نخبة من الأساتذة المتمرسين يشرحون بأسلوب مبسط وواضح يسهل الفهم",
  },
  {
    icon: Shield,
    color: "#0284C7",
    bg: "#E0F2FE",
    title: "دروس مبسطة وعالية الجودة",
    desc: "شرح واضح ومنهجي يناسب مستوى التلميذ ويضمن الفهم الكامل لكل درس",
  },
  {
    icon: Smartphone,
    color: "#0F54EF",
    bg: "#EBF2FF",
    title: "متاح على جميع الأجهزة",
    desc: "استخدم المنصة على هاتفك (أندرويد أو آيفون) أو على حاسوبك بكل سهولة",
  },
  {
    icon: Globe,
    color: "#B91C1C",
    bg: "#FEE2E2",
    title: "باك و بيام في منصة واحدة",
    desc: "محتوى متكامل يغطي مناهج الباكالوريا وشهادة البيام في آن واحد",
  },
];

export function WhyChooseSection() {
  return (
    <section id="why" dir="rtl" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-2 rounded-full text-sm font-bold mb-4"
            style={{ background: "#EBF2FF", color: "#0F54EF", fontFamily: "'Cairo', sans-serif" }}
          >
            لماذا سين؟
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
            لماذا تختار <span style={{ color: "#0F54EF" }}>منصة سين</span>؟
          </h2>
          <p
            className="text-gray-500 max-w-xl mx-auto"
            style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1.05rem", lineHeight: 1.8 }}
          >
            سين ليست مجرد منصة تعليمية، هي رفيقك طوال رحلة المراجعة حتى النجاح
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, #F0F5FF, #EBF2FF)",
                border: "1px solid #BFDBFE",
              }}
            >
              <div className="text-3xl mb-2">{stat.emoji}</div>
              <p
                className="font-black mb-1"
                style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1.8rem", color: "#0F54EF" }}
              >
                {stat.value}
              </p>
              <p
                className="font-bold text-gray-800 text-sm"
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                {stat.label}
              </p>
              <p
                className="text-gray-400 text-xs mt-1"
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group flex gap-4 p-5 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 bg-white"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: feature.bg }}
                >
                  <Icon style={{ color: feature.color }} size={22} />
                </div>
                <div>
                  <h4
                    className="font-bold mb-1.5"
                    style={{ fontFamily: "'Cairo', sans-serif", color: "#0A0A0A", fontSize: "0.95rem" }}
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
              </div>
            );
          })}
        </div>

        {/* Bottom dark CTA banner */}
        <div
          className="mt-14 p-8 rounded-3xl text-center relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #030C1F, #051640, #0F54EF)" }}
        >
          <div
            className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #93C5FD, transparent)" }}
          />
          <div className="text-5xl mb-4">💬</div>
          <p
            className="text-white/90 max-w-2xl mx-auto mb-4"
            style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1.2rem", lineHeight: 1.8, fontWeight: 600 }}
          >
            "أكثر من 5000 تلميذ جزائري يراجعون الآن مع سين — انضم إليهم واجعل المراجعة أسهل وأكثر فعالية"
          </p>
          <div className="flex justify-center gap-1 mb-6">
            {[1, 2, 3, 4, 5].map((s) => (
              <span key={s} className="text-amber-400 text-xl">⭐</span>
            ))}
          </div>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="https://order.siine.dz/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl font-bold text-sm"
              style={{
                background: "white",
                color: "#0F54EF",
                fontFamily: "'Cairo', sans-serif",
              }}
            >
              اشترك الآن
            </a>
            <a
              href="https://school.siine.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl font-bold text-sm border-2 border-white/30 text-white hover:bg-white/10 transition-colors"
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              سجل مجاناً
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
