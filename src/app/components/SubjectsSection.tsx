const subjects = [
  {
    name: "الرياضيات",
    nameFr: "Mathématiques",
    emoji: "📐",
    color: "#0F54EF",
    bg: "linear-gradient(135deg, #EBF2FF, #DBEAFE)",
    border: "#BFDBFE",
    desc: "تحليل، هندسة، إحصاء، تفاضل وتكامل",
  },
  {
    name: "العلوم الفيزيائية",
    nameFr: "Sciences Physiques",
    emoji: "⚗️",
    color: "#0284C7",
    bg: "linear-gradient(135deg, #E0F2FE, #BAE6FD)",
    border: "#7DD3FC",
    desc: "ميكانيك، كيمياء، كهرباء، فيزياء حديثة",
  },
  {
    name: "علوم الطبيعة والحياة",
    nameFr: "Sciences de la Nature",
    emoji: "🧬",
    color: "#059669",
    bg: "linear-gradient(135deg, #D1FAE5, #A7F3D0)",
    border: "#6EE7B7",
    desc: "علم الأحياء، علم البيئة، الكيمياء الحيوية",
  },
  {
    name: "اللغة العربية",
    nameFr: "Langue Arabe",
    emoji: "📖",
    color: "#B45309",
    bg: "linear-gradient(135deg, #FEF3C7, #FDE68A)",
    border: "#FCD34D",
    desc: "نحو، أدب، نصوص، تعبير كتابي",
  },
  {
    name: "التاريخ والجغرافيا",
    nameFr: "Histoire-Géographie",
    emoji: "🌍",
    color: "#B91C1C",
    bg: "linear-gradient(135deg, #FEE2E2, #FECACA)",
    border: "#FCA5A5",
    desc: "التاريخ المعاصر، الجغرافيا الإقليمية",
  },
  {
    name: "اللغة الإنجليزية",
    nameFr: "Langue Anglaise",
    emoji: "🇬🇧",
    color: "#1D4ED8",
    bg: "linear-gradient(135deg, #DBEAFE, #BFDBFE)",
    border: "#93C5FD",
    desc: "قواعد، قراءة، كتابة، فهم المسموع",
  },
  {
    name: "اللغة الفرنسية",
    nameFr: "Langue Française",
    emoji: "🇫🇷",
    color: "#9D174D",
    bg: "linear-gradient(135deg, #FCE7F3, #FBCFE8)",
    border: "#F9A8D4",
    desc: "نحو، أدب، تعبير، نصوص متنوعة",
  },
  {
    name: "الفلسفة",
    nameFr: "Philosophie",
    emoji: "🧠",
    color: "#6D28D9",
    bg: "linear-gradient(135deg, #EDE9FE, #DDD6FE)",
    border: "#C4B5FD",
    desc: "منطق، أخلاق، مذاهب فلسفية",
  },
];

export function SubjectsSection() {
  return (
    <section id="subjects" dir="rtl" className="py-20" style={{ background: "#F9FAFB" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-2 rounded-full text-sm font-bold mb-4"
            style={{ background: "#EBF2FF", color: "#0F54EF", fontFamily: "'Cairo', sans-serif" }}
          >
            المواد الدراسية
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
            جميع <span style={{ color: "#0F54EF" }}>المواد الدراسية</span> في مكان واحد
          </h2>
          <p
            className="text-gray-500 max-w-xl mx-auto"
            style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1.05rem", lineHeight: 1.8 }}
          >
            دروس مرتبة ومبوبة حسب كل مادة لتسهل عليك المراجعة وتوفر وقتك
          </p>
        </div>

        {/* Subject Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {subjects.map((subject) => (
            <div
              key={subject.name}
              className="group relative rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border"
              style={{ background: subject.bg, borderColor: subject.border }}
            >
              {/* Emoji */}
              <div className="text-4xl mb-3 w-14 h-14 flex items-center justify-center rounded-2xl bg-white/60 shadow-sm">
                {subject.emoji}
              </div>

              {/* Name */}
              <h3
                className="font-black mb-1"
                style={{ fontFamily: "'Cairo', sans-serif", color: subject.color, fontSize: "1rem" }}
              >
                {subject.name}
              </h3>

              {/* French name */}
              <p
                className="text-xs mb-2 opacity-70"
                style={{ fontFamily: "'Cairo', sans-serif", color: subject.color }}
              >
                {subject.nameFr}
              </p>

              {/* Desc */}
              <p
                className="text-gray-600 text-xs leading-relaxed"
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                {subject.desc}
              </p>

              {/* Hover arrow */}
              <div
                className="absolute top-4 left-4 w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ background: subject.color }}
              >
                <span className="text-white text-xs">←</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="text-center mt-10">
          <p
            className="text-gray-400 text-sm"
            style={{ fontFamily: "'Cairo', sans-serif" }}
          >
            ✨ يتم إضافة مواد ودروس جديدة باستمرار
          </p>
        </div>
      </div>
    </section>
  );
}
