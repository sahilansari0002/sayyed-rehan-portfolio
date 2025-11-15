import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const scrollTopRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Scroll to top functionality
    const handleScrollTop = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const scrollTopBtn = scrollTopRef.current;
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", handleScrollTop);
      
      // Hover animation
      const handleMouseEnter = () => {
        gsap.to(scrollTopBtn, {
          scale: 1.1,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      const handleMouseLeave = () => {
        gsap.to(scrollTopBtn, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      scrollTopBtn.addEventListener("mouseenter", handleMouseEnter);
      scrollTopBtn.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        scrollTopBtn.removeEventListener("click", handleScrollTop);
        scrollTopBtn.removeEventListener("mouseenter", handleMouseEnter);
        scrollTopBtn.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer ref={footerRef} className="relative py-12 px-4 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Sayyed Rehan
            </h3>
            <p className="text-gray-300">
              Java Full Stack Developer passionate about creating innovative digital solutions.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {["Home", "About", "Experience", "Skills", "Projects", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block text-gray-300 hover:text-cyan-400 transition-colors duration-300"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          
          {/* Social Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              {[
                { icon: "💼", label: "LinkedIn", href: "https://www.linkedin.com/in/sayyedrehan0002" },
                { icon: "🐙", label: "GitHub", href: "https://github.com/mr-rehan19" },
                { icon: "🐦", label: "Instagram", href: "https://www.instagram.com/srehan2.0?igsh=MTNkcjFubmkyNjUxMw==" },
                { icon: "📧", label: "Email", href: "mailto:sayyedrehan0019@gmail.com" }
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-12 h-12 bg-gray-800/50 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center text-xl hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-500 hover:border-transparent transition-all duration-300 hover:scale-110"
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
          <p className="text-gray-400 text-center md:text-left">
            © 2025 Sayyed Rehan — Java Full Stack Developer. All rights reserved.
          </p>
          
          {/* Scroll to Top Button */}
          <button
            ref={scrollTopRef}
            className="mt-4 md:mt-0 w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
            title="Scroll to top"
          >
            ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
