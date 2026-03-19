import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import siineLogo from "../../imports/siine-Logo-file-04.svg";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "الرئيسية", href: "#home" },
    { label: "المواد", href: "#subjects" },
    { label: "الأساتذة", href: "#teachers" },
    { label: "حول المنصة", href: "#about" },
    { label: "تواصل معنا", href: "#contact" },
  ];

  return (
    <nav
      dir="rtl"
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/97 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center flex-shrink-0">
            {/* Clip-container crops whitespace from the SVG viewport */}
            <div style={{ width: "100px", height: "38px", overflow: "hidden", position: "relative", flexShrink: 0 }}>
              <img
                src={siineLogo}
                alt="سين Siine"
                style={{
                  position: "absolute",
                  width: "220px",
                  height: "220px",
                  top: "-63px",
                  left: "-52px",
                  objectFit: "contain",
                  filter:
                    "invert(27%) sepia(91%) saturate(3109%) hue-rotate(212deg) brightness(93%) contrast(101%)",
                }}
              />
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-600 font-semibold text-sm relative group transition-colors duration-200"
                style={{ fontFamily: "'Cairo', sans-serif" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#0F54EF")}
                onMouseLeave={e => (e.currentTarget.style.color = "")}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 right-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                  style={{ background: "#0F54EF" }}
                />
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://school.siine.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 hover:bg-blue-50"
              style={{
                border: "2px solid #0F54EF",
                color: "#0F54EF",
                fontFamily: "'Cairo', sans-serif",
              }}
            >
              سجل الآن
            </a>
            <a
              href="https://order.siine.dz/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl font-bold text-sm text-white shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
              style={{
                background: "#0F54EF",
                fontFamily: "'Cairo', sans-serif",
              }}
            >
              اشترك الآن
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-4 space-y-1 bg-white">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-gray-700 rounded-lg font-semibold transition-colors text-sm"
                style={{ fontFamily: "'Cairo', sans-serif" }}
                onClick={() => setIsMenuOpen(false)}
                onMouseEnter={e => { e.currentTarget.style.background = "#EBF2FF"; e.currentTarget.style.color = "#0F54EF"; }}
                onMouseLeave={e => { e.currentTarget.style.background = ""; e.currentTarget.style.color = ""; }}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-3 px-4">
              <a
                href="https://school.siine.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center px-5 py-3 rounded-xl font-bold text-sm transition-all"
                style={{
                  border: "2px solid #0F54EF",
                  color: "#0F54EF",
                  fontFamily: "'Cairo', sans-serif",
                }}
              >
                سجل الآن
              </a>
              <a
                href="https://order.siine.dz/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center px-5 py-3 rounded-xl font-bold text-sm text-white shadow-md transition-all"
                style={{
                  background: "#0F54EF",
                  fontFamily: "'Cairo', sans-serif",
                }}
              >
                اشترك الآن
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}