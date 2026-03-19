import { Users, Video, Star } from "lucide-react";
import desktopScreenshot from "figma:asset/8419c76aad2afced06dd80389021c570df46423a.png";
import mobileScreenshot from "figma:asset/46e50789212c9630d157c60edbac726447287c5c.png";
import siineLogo from "../../imports/siine-Logo-file-04.svg";

const trustStats = [
  { icon: Users, value: "+5000", label: "مستخدم نشط" },
  { icon: Video, value: "+700", label: "فيديو مسجل" },
  { icon: Star, value: "BAC & BEM", label: "منصة متكاملة" },
];

export function HeroSection() {
  return (
    <section
      id="home"
      dir="rtl"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #030C1F 0%, #051640 35%, #083099 65%, #0F54EF 100%)",
      }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #60A5FA, transparent)" }}
        />
        <div
          className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #F59E0B, transparent)" }}
        />
        <div
          className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #93C5FD, transparent)" }}
        />
        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* ── Text Content ── */}
          <div className="text-right">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
              <span
                className="text-amber-300 text-sm font-semibold"
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                المنصة التعليمية الأولى للباك والبيام في الجزائر
              </span>
            </div>

            {/* Main Headline */}
            <h1
              className="text-white mb-4"
              style={{
                fontFamily: "'Cairo', sans-serif",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                fontWeight: 900,
                lineHeight: 1.2,
              }}
            >
              سين{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #F59E0B, #FBBF24)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                سبيلك
              </span>{" "}
              للنجاح
            </h1>

            {/* Subtitle */}
            <p
              className="mb-8 leading-relaxed"
              style={{
                fontFamily: "'Cairo', sans-serif",
                fontSize: "clamp(1rem, 2vw, 1.15rem)",
                maxWidth: "560px",
                marginRight: 0,
                marginLeft: "auto",
                color: "rgba(219,234,254,0.9)",
              }}
            >
              منصة تعليمية جزائرية تساعد تلاميذ الباك والبيام على المراجعة بسهولة من خلال{" "}
              <strong className="text-amber-300">دروس مسجلة</strong> وتمارين وحلول امتحانات سابقة، مع محتوى حصري وأساتذة ذوي خبرة.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-end mb-10">
              <a
                href="https://order.siine.dz/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-lg shadow-xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "#0F54EF",
                  color: "white",
                  fontFamily: "'Cairo', sans-serif",
                  boxShadow: "0 8px 32px rgba(15,84,239,0.45)",
                }}
              >
                اشترك الآن
                <span className="text-xl">←</span>
              </a>
              <a
                href="https://school.siine.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-lg text-white border-2 border-white/30 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1"
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                سجل الآن مجاناً
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-3 justify-end">
              {[
                "✅ دروس حصرية لمنصة سين",
                "✅ بدون اشتراك شهري",
                "✅ متاح على جميع الأجهزة",
              ].map((item) => (
                <span
                  key={item}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs px-3 py-1.5 rounded-full"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* ── Device Mockups ── */}
          <div className="relative flex justify-center items-center min-h-[420px]">

            {/* ── Desktop / Browser Mockup ── */}
            <div
              className="relative z-10 w-full max-w-[460px] rounded-2xl overflow-hidden shadow-2xl"
              style={{ border: "2px solid rgba(255,255,255,0.12)", background: "#0A0F1A" }}
            >
              {/* Browser chrome bar */}
              <div
                className="flex items-center gap-2 px-3 py-2.5"
                style={{ background: "#0A0F1A", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
              >
                {/* Traffic lights */}
                <div className="flex gap-1.5 flex-shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FFBD2E" }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#28C840" }} />
                </div>
                {/* URL bar */}
                <div
                  className="flex-1 mx-2 px-3 py-1 rounded-md flex items-center gap-2"
                  style={{ background: "#161D2E" }}
                >
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#22C55E" }} />
                  <span
                    className="text-xs truncate"
                    style={{ color: "#93C5FD", fontFamily: "monospace" }}
                  >
                    school.siine.net
                  </span>
                </div>
              </div>

              {/* Screenshot */}
              <div className="overflow-hidden" style={{ maxHeight: "290px" }}>
                <img
                  src={desktopScreenshot}
                  alt="Siine desktop app"
                  style={{ width: "100%", display: "block", objectFit: "cover", objectPosition: "top" }}
                />
              </div>

              {/* Bottom stand */}
              <div className="h-2 rounded-b-xl" style={{ background: "#111827" }} />
            </div>

            {/* Stand leg */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-3 w-1/2 rounded-b-xl z-10"
              style={{ background: "#0f172a", opacity: 0.8 }}
            />

            {/* ── Floating Mobile Mockup ── */}
            <div
              className="absolute -left-6 top-4 z-20 rounded-[2rem] overflow-hidden shadow-2xl"
              style={{
                width: "115px",
                border: "2px solid rgba(255,255,255,0.18)",
                background: "#0A0F1A",
              }}
            >
              {/* Dynamic island / notch */}
              <div
                className="flex justify-center pt-2 pb-1"
                style={{ background: "#0A0F1A" }}
              >
                <div
                  className="w-10 h-3 rounded-full"
                  style={{ background: "#1A2030" }}
                />
              </div>

              {/* Screenshot */}
              <div className="overflow-hidden" style={{ height: "220px" }}>
                <img
                  src={mobileScreenshot}
                  alt="Siine mobile app"
                  style={{ width: "100%", display: "block", objectFit: "cover", objectPosition: "top" }}
                />
              </div>

              {/* Home bar */}
              <div
                className="flex justify-center py-2"
                style={{ background: "#0A0F1A" }}
              >
                <div
                  className="w-10 h-1 rounded-full"
                  style={{ background: "#374151" }}
                />
              </div>
            </div>

            {/* ── Floating badge — logo + users ── */}
            <div
              className="absolute -right-2 -top-4 bg-white rounded-2xl px-4 py-3 shadow-2xl z-30 flex items-center gap-2"
            >
              {/* Siine logo — cropped to visible artwork */}
              <div style={{ width: "54px", height: "22px", overflow: "hidden", position: "relative", flexShrink: 0 }}>
                <img
                  src={siineLogo}
                  alt="سين"
                  style={{
                    position: "absolute",
                    width: "120px",
                    height: "120px",
                    top: "-34px",
                    left: "-28px",
                    filter:
                      "invert(27%) sepia(91%) saturate(3109%) hue-rotate(212deg) brightness(93%) contrast(101%)",
                  }}
                />
              </div>
              <div>
                <p
                  className="font-black text-sm"
                  style={{ color: "#0F54EF", fontFamily: "'Cairo', sans-serif" }}
                >
                  +5000
                </p>
                <p
                  className="text-xs text-gray-500"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  مستخدم
                </p>
              </div>
            </div>

            {/* ── Floating badge — videos ── */}
            <div
              className="absolute -right-2 bottom-8 bg-amber-400 rounded-2xl px-4 py-3 shadow-xl z-30"
            >
              <div className="flex items-center gap-2">
                <div className="text-xl">🎬</div>
                <div>
                  <p
                    className="text-xs font-black text-amber-900"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    +700
                  </p>
                  <p
                    className="text-xs text-amber-800"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    فيديو
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats Row ── */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mr-0 ml-auto">
          {trustStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-4 justify-end bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-6 py-4"
              >
                <div>
                  <p
                    className="text-white font-black text-2xl text-right"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="text-blue-200 text-sm text-right"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    {stat.label}
                  </p>
                </div>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(255,255,255,0.12)" }}
                >
                  <Icon className="text-amber-300" size={24} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 30C1200 80 960 0 720 30C480 60 240 0 0 30L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}