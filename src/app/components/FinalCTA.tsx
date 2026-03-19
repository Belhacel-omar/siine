export function FinalCTA() {
  return (
    <section
      id="cta"
      dir="rtl"
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #030C1F 0%, #051640 40%, #0F54EF 100%)" }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #60A5FA, transparent)" }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #F59E0B, transparent)" }}
        />
        {/* Stars */}
        {[
          { top: "10%", left: "5%" }, { top: "20%", left: "15%" }, { top: "5%", left: "30%" },
          { top: "35%", left: "8%" }, { top: "50%", left: "3%" }, { top: "65%", left: "20%" },
          { top: "80%", left: "10%" }, { top: "90%", left: "35%" }, { top: "15%", left: "55%" },
          { top: "45%", left: "48%" }, { top: "70%", left: "60%" }, { top: "85%", left: "75%" },
          { top: "25%", left: "70%" }, { top: "55%", left: "85%" }, { top: "10%", left: "90%" },
          { top: "40%", left: "95%" }, { top: "75%", left: "92%" }, { top: "60%", left: "42%" },
          { top: "30%", left: "88%" }, { top: "95%", left: "52%" },
        ].map((pos, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{ top: pos.top, left: pos.left }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top badge */}
        <div
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 mb-8"
          style={{
            background: "rgba(245, 158, 11, 0.15)",
            border: "1px solid rgba(245, 158, 11, 0.35)",
          }}
        >
          <span className="text-amber-400 text-lg">🎓</span>
          <span
            className="text-amber-300 font-semibold text-sm"
            style={{ fontFamily: "'Cairo', sans-serif" }}
          >
            انضم إلى أكثر من 5000 تلميذ
          </span>
        </div>

        {/* Main headline */}
        <h2
          className="text-white mb-6"
          style={{
            fontFamily: "'Cairo', sans-serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 900,
            lineHeight: 1.3,
          }}
        >
          ابدأ رحلتك نحو{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #F59E0B, #FBBF24)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            النجاح
          </span>{" "}
          اليوم
        </h2>

        {/* Subtitle */}
        <p
          className="mb-10 max-w-2xl mx-auto"
          style={{
            fontFamily: "'Cairo', sans-serif",
            fontSize: "1.1rem",
            lineHeight: 1.8,
            color: "rgba(219,234,254,0.85)",
          }}
        >
          لا تضيع وقتك — انضم إلى سين الآن واستفد من أكثر من 700 فيديو مسجل لجميع المواد بدروس حصرية مع أفضل الأساتذة
        </p>

        {/* Value props */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            "✅ 1500 دج فقط",
            "✅ وصول دائم بدون انتهاء",
            "✅ باك + بيام",
            "✅ جميع المواد",
          ].map((item) => (
            <span
              key={item}
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm px-4 py-2 rounded-full font-semibold"
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              {item}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://order.siine.dz/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center px-10 py-5 rounded-2xl font-black text-lg shadow-2xl transition-all duration-300 hover:-translate-y-1"
            style={{
              background: "white",
              color: "#0F54EF",
              fontFamily: "'Cairo', sans-serif",
              minWidth: "220px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
            }}
          >
            🚀 اشترك الآن — 1500 دج
          </a>
          <a
            href="https://school.siine.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center px-10 py-5 rounded-2xl font-bold text-lg text-white border-2 border-white/30 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1"
            style={{ fontFamily: "'Cairo', sans-serif", minWidth: "220px" }}
          >
            سجل مجاناً الآن
          </a>
        </div>

        {/* Bottom note */}
        <p
          className="text-blue-200/60 text-sm mt-8"
          style={{ fontFamily: "'Cairo', sans-serif" }}
        >
          سين — المنصة التعليمية الجزائرية 🇩🇿
        </p>
      </div>
    </section>
  );
}
