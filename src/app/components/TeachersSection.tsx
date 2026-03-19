import { Star, Award } from "lucide-react";

const teachers = [
  {
    id: 1,
    name: "أ. محمد أمين بوزيد",
    subject: "الرياضيات",
    subjectFr: "Mathématiques",
    tag: "باك + بيام",
    credibility: "15 سنة خبرة في التدريس",
    rating: 4.9,
    lessons: 120,
    color: "#0F54EF",
    bg: "#EBF2FF",
    image: "https://images.unsplash.com/photo-1771050889377-b68415885c64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300",
  },
  {
    id: 2,
    name: "أ. كريم بن علي",
    subject: "العلوم الفيزيائية",
    subjectFr: "Sciences Physiques",
    tag: "باك",
    credibility: "أستاذ ثانوي معتمد",
    rating: 4.8,
    lessons: 95,
    color: "#0284C7",
    bg: "#E0F2FE",
    image: "https://images.unsplash.com/photo-1561089489-f13d5e730d72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300",
  },
  {
    id: 3,
    name: "أ. فاطمة الزهراء مسعود",
    subject: "علوم الطبيعة والحياة",
    subjectFr: "Sciences Naturelles",
    tag: "باك + بيام",
    credibility: "دكتوراه في علم الأحياء",
    rating: 4.9,
    lessons: 88,
    color: "#059669",
    bg: "#D1FAE5",
    image: "https://images.unsplash.com/photo-1758685848208-e108b6af94cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300",
  },
  {
    id: 4,
    name: "أ. يوسف بوعلام",
    subject: "اللغة العربية",
    subjectFr: "Langue Arabe",
    tag: "باك + بيام",
    credibility: "ماجستير في الأدب العربي",
    rating: 4.7,
    lessons: 75,
    color: "#B45309",
    bg: "#FEF3C7",
    image: "https://images.unsplash.com/photo-1631911950144-5d6d45a73665?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300",
  },
  {
    id: 5,
    name: "أ. سارة حمدي",
    subject: "اللغة الإنجليزية",
    subjectFr: "Langue Anglaise",
    tag: "باك + بيام",
    credibility: "شهادة IELTS 8.5",
    rating: 4.8,
    lessons: 82,
    color: "#1D4ED8",
    bg: "#DBEAFE",
    image: "https://images.unsplash.com/photo-1649819697232-e9a257444192?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300",
  },
  {
    id: 6,
    name: "أ. أيوب بن خالد",
    subject: "التاريخ والجغرافيا",
    subjectFr: "Histoire-Géographie",
    tag: "باك",
    credibility: "10 سنوات خبرة في التدريس",
    rating: 4.7,
    lessons: 68,
    color: "#B91C1C",
    bg: "#FEE2E2",
    image: "https://images.unsplash.com/flagged/photo-1574110906643-8311b0ce29d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300",
  },
];

export function TeachersSection() {
  return (
    <section id="teachers" dir="rtl" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-2 rounded-full text-sm font-bold mb-4"
            style={{ background: "#EBF2FF", color: "#0F54EF", fontFamily: "'Cairo', sans-serif" }}
          >
            نخبة الأساتذة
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
            أساتذة <span style={{ color: "#0F54EF" }}>متخصصون</span> وذوو خبرة
          </h2>
          <p
            className="text-gray-500 max-w-xl mx-auto"
            style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1.05rem", lineHeight: 1.8 }}
          >
            تعلم مع نخبة من أفضل الأساتذة الجزائريين الذين يشرحون بأسلوب مبسط وواضح
          </p>
        </div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="group rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white"
            >
              {/* Top color strip */}
              <div
                className="h-1.5 w-full"
                style={{ background: teacher.id === 1 ? "#0F54EF" : teacher.color }}
              />

              <div className="p-6">
                {/* Teacher photo & info */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative flex-shrink-0">
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      className="w-16 h-16 rounded-2xl object-cover"
                      style={{ border: `3px solid ${teacher.bg}` }}
                    />
                    <div
                      className="absolute -bottom-1 -left-1 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: teacher.id === 1 ? "#0F54EF" : teacher.color }}
                    >
                      <Award className="text-white" size={10} />
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3
                          className="font-black text-gray-900"
                          style={{ fontFamily: "'Cairo', sans-serif", fontSize: "0.95rem" }}
                        >
                          {teacher.name}
                        </h3>
                        <span
                          className="inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-bold"
                          style={{
                            background: teacher.bg,
                            color: teacher.id === 1 ? "#0F54EF" : teacher.color,
                            fontFamily: "'Cairo', sans-serif",
                          }}
                        >
                          {teacher.subject}
                        </span>
                      </div>
                      <span
                        className="text-xs px-2 py-1 rounded-full font-semibold"
                        style={{ background: "#F0FDF4", color: "#059669", fontFamily: "'Cairo', sans-serif" }}
                      >
                        {teacher.tag}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Credibility */}
                <p
                  className="text-gray-500 text-sm mb-4"
                  style={{ fontFamily: "'Cairo', sans-serif", lineHeight: 1.6 }}
                >
                  🎓 {teacher.credibility}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-amber-400 fill-amber-400" />
                    <span
                      className="font-black text-gray-800 text-sm"
                      style={{ fontFamily: "'Cairo', sans-serif" }}
                    >
                      {teacher.rating}
                    </span>
                    <span
                      className="text-gray-400 text-xs"
                      style={{ fontFamily: "'Cairo', sans-serif" }}
                    >
                      تقييم
                    </span>
                  </div>
                  <div
                    className="text-sm font-bold"
                    style={{
                      color: teacher.id === 1 ? "#0F54EF" : teacher.color,
                      fontFamily: "'Cairo', sans-serif",
                    }}
                  >
                    +{teacher.lessons} درس
                  </div>
                  <span
                    className="text-xs text-gray-400"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    {teacher.subjectFr}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://school.siine.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            style={{
              background: "#0F54EF",
              fontFamily: "'Cairo', sans-serif",
              fontSize: "1rem",
              boxShadow: "0 4px 20px rgba(15,84,239,0.35)",
            }}
          >
            <span>ابدأ التعلم مع أساتذة سين</span>
            <span>←</span>
          </a>
        </div>
      </div>
    </section>
  );
}
