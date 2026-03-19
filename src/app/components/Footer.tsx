import { Phone, Mail, MapPin } from "lucide-react";

const navLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "المواد", href: "#subjects" },
  { label: "الأساتذة", href: "#teachers" },
  { label: "حول المنصة", href: "#about" },
  { label: "تواصل معنا", href: "#contact" },
];

const subjects = [
  "الرياضيات",
  "العلوم الفيزيائية",
  "علوم الطبيعة والحياة",
  "اللغة العربية",
  "التاريخ والجغرافيا",
  "اللغة الإنجليزية",
  "اللغة الفرنسية",
];

export function Footer() {
  return (
    <footer
      id="contact"
      dir="rtl"
      style={{ background: "#0A0A0A" }}
    >
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shadow-lg"
                style={{ background: "#0F54EF" }}
              >
                <span
                  className="text-white font-black text-xl"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  س
                </span>
              </div>
              <div>
                <span
                  className="text-xl font-black text-white"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  سين
                </span>
                <p
                  className="text-xs leading-none"
                  style={{ color: "#60A5FA", fontFamily: "'Cairo', sans-serif" }}
                >
                  Siine
                </p>
              </div>
            </div>

            <p
              className="text-gray-400 mb-5 leading-relaxed"
              style={{ fontFamily: "'Cairo', sans-serif", fontSize: "0.9rem" }}
            >
              منصة تعليمية جزائرية تساعد تلاميذ الباك والبيام على المراجعة بسهولة وفعالية.
            </p>

            {/* Slogan */}
            <div
              className="inline-block px-4 py-2 rounded-xl"
              style={{
                background: "rgba(15,84,239,0.15)",
                border: "1px solid rgba(15,84,239,0.3)",
              }}
            >
              <p
                className="font-bold text-sm"
                style={{ color: "#60A5FA", fontFamily: "'Cairo', sans-serif" }}
              >
                سين سبيلك للنجاح 🌟
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="text-white font-black mb-5"
              style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1rem" }}
            >
              روابط سريعة
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 text-sm flex items-center gap-2 group transition-colors duration-200"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#60A5FA")}
                    onMouseLeave={e => (e.currentTarget.style.color = "")}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors duration-200"
                      style={{ background: "#1D4ED8" }}
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Subjects */}
          <div>
            <h4
              className="text-white font-black mb-5"
              style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1rem" }}
            >
              المواد الدراسية
            </h4>
            <ul className="space-y-3">
              {subjects.map((subj) => (
                <li key={subj}>
                  <a
                    href="#subjects"
                    className="text-gray-400 text-sm flex items-center gap-2 transition-colors duration-200"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#60A5FA")}
                    onMouseLeave={e => (e.currentTarget.style.color = "")}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "#1D4ED8" }}
                    />
                    {subj}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white font-black mb-5"
              style={{ fontFamily: "'Cairo', sans-serif", fontSize: "1rem" }}
            >
              تواصل معنا
            </h4>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(15,84,239,0.2)" }}
                >
                  <Phone size={16} style={{ color: "#60A5FA" }} />
                </div>
                <div>
                  <p
                    className="text-gray-500 text-xs mb-0.5"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    رقم الهاتف
                  </p>
                  <a
                    href="tel:0560460901"
                    className="text-white text-sm font-semibold transition-colors"
                    style={{ fontFamily: "'Cairo', sans-serif", direction: "ltr", display: "block" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#60A5FA")}
                    onMouseLeave={e => (e.currentTarget.style.color = "")}
                  >
                    0560 46 09 01
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(15,84,239,0.2)" }}
                >
                  <Mail size={16} style={{ color: "#60A5FA" }} />
                </div>
                <div>
                  <p
                    className="text-gray-500 text-xs mb-0.5"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    البريد الإلكتروني
                  </p>
                  <a
                    href="mailto:contact@siinedz.com"
                    className="text-white text-sm font-semibold transition-colors"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#60A5FA")}
                    onMouseLeave={e => (e.currentTarget.style.color = "")}
                  >
                    contact@siinedz.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(15,84,239,0.2)" }}
                >
                  <MapPin size={16} style={{ color: "#60A5FA" }} />
                </div>
                <div>
                  <p
                    className="text-gray-500 text-xs mb-0.5"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    العنوان
                  </p>
                  <p
                    className="text-white text-sm font-semibold"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    القبة، الجزائر العاصمة
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Links */}
            <div className="mt-6 space-y-2">
              <a
                href="https://order.siine.dz/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 rounded-xl font-bold text-sm text-white shadow-lg transition-all"
                style={{
                  background: "#0F54EF",
                  fontFamily: "'Cairo', sans-serif",
                  boxShadow: "0 4px 16px rgba(15,84,239,0.4)",
                }}
              >
                اشترك الآن
              </a>
              <a
                href="https://school.siine.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 rounded-xl font-bold text-sm transition-colors"
                style={{
                  border: "1px solid rgba(15,84,239,0.4)",
                  color: "#60A5FA",
                  fontFamily: "'Cairo', sans-serif",
                }}
              >
                سجل مجاناً
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p
              className="text-gray-600 text-sm"
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              © 2025 سين — Siine. جميع الحقوق محفوظة 🇩🇿
            </p>
            <div className="flex items-center gap-4">
              <span
                className="text-gray-600 text-xs"
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                منصة تعليمية جزائرية
              </span>
              <span className="text-gray-700">•</span>
              <span
                className="text-gray-600 text-xs"
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                Plateforme éducative algérienne
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
