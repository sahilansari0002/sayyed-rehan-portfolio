import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import OptimizedHero from "./OptimizedHero";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.8 });

    // Enhanced entrance animations
    tl.fromTo(titleRef.current,
      { y: 80, opacity: 0, rotationX: 45 },
      { y: 0, opacity: 1, rotationX: 0, duration: 1.2, ease: "power3.out" }
    )
    .fromTo(subtitleRef.current,
      { y: 60, opacity: 0, scale: 0.8 },
      { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
      "-=0.8"
    )
    .fromTo(buttonsRef.current,
      { y: 40, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" },
      "-=0.6"
    )
    .fromTo(socialRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
      "-=0.4"
    );

    // Continuous floating animation for social icons
    gsap.to(socialRef.current, {
      y: -5,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut"
    });
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced 3D Background */}
      <OptimizedHero />
      
      {/* Main Content with improved readability */}
      <div className="text-center z-10 px-4 max-w-5xl mx-auto relative">
        <h1
          ref={titleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight drop-shadow-2xl"
        >
          Hi, I'm Sayyed Rehan
          <br />
          <span className="text-4xl md:text-6xl lg:text-7xl bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Java Full Stack Developer
          </span>
        </h1>
        
        <p
          ref={subtitleRef}
          className="text-xl md:text-2xl lg:text-3xl text-gray-200 mb-8 max-w-4xl mx-auto leading-relaxed backdrop-blur-md bg-black/40 rounded-2xl p-8 border border-white/20 shadow-2xl"
        >
          I build responsive, scalable and seamless digital experiences across front-end and back-end.
          <br />
          <span className="text-lg md:text-xl text-cyan-300 mt-2 block font-medium">
            Transforming ideas into powerful web applications ✨
          </span>
        </p>
        
        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
          <button
            onClick={scrollToProjects}
            className="group relative px-10 py-5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full text-white font-bold text-lg transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-cyan-500/50 backdrop-blur-sm border border-white/30 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              <span>View Projects</span>
              <span className="text-2xl group-hover:rotate-12 transition-transform duration-300">🚀</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute inset-0 bg-white/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500"></div>
          </button>
          
          <button
            onClick={scrollToContact}
            className="group relative px-10 py-5 border-3 border-cyan-400 rounded-full text-cyan-400 font-bold text-lg transition-all duration-500 hover:bg-cyan-400 hover:text-gray-900 hover:scale-110 hover:shadow-2xl hover:shadow-cyan-400/50 backdrop-blur-sm bg-black/30 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              <span>Contact Me</span>
              <span className="text-xl group-hover:scale-125 transition-transform duration-300">💬</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 opacity-90"></div>
          </button>
        </div>

        {/* Enhanced Social Links */}
        <div ref={socialRef} className="flex justify-center gap-6">
          <a
            href="https://github.com/mr-rehan19"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-14 h-14 bg-gradient-to-r from-gray-700 to-gray-900 rounded-full flex items-center justify-center text-white text-xl transition-all duration-300 hover:scale-125 hover:shadow-xl hover:shadow-gray-500/30 border border-white/20"
          >
            <span className="group-hover:rotate-12 transition-transform duration-300">🐙</span>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-800 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
          
          <a
            href="https://www.linkedin.com/in/sayyedrehan0002"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-14 h-14 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white text-xl transition-all duration-300 hover:scale-125 hover:shadow-xl hover:shadow-blue-500/30 border border-white/20"
          >
            <span className="group-hover:rotate-12 transition-transform duration-300">💼</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
          
          <a
            href="https://www.instagram.com/srehan2.0?igsh=MTNkcjFubmkyNjUxMw=="
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-14 h-14 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl transition-all duration-300 hover:scale-125 hover:shadow-xl hover:shadow-pink-500/30 border border-white/20"
          >
            <span className="group-hover:rotate-12 transition-transform duration-300">📸</span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
        </div>
      </div>

      {/* Enhanced Floating UI Elements */}
      <div className="absolute bottom-1 left-1/4 hidden lg:block animate-float z-11">
        <div className="bg-gray-900/90 backdrop-blur-xl border border-cyan-400/50 rounded-xl p-6 text-cyan-400 font-mono text-sm shadow-2xl hover:scale-105 transition-transform duration-300">
          <div className="text-purple-400">const developer = {`{`}</div>
          <div className="ml-4 text-cyan-300">name: <span className="text-yellow-300">"Sayyed Rehan"</span>,</div>
          <div className="ml-4 text-cyan-300">role: <span className="text-yellow-300">"Full Stack"</span>,</div>
          <div className="ml-4 text-cyan-300">skills: <span className="text-green-300">["Java", "React"]</span></div>
          <div className="text-purple-400">{`}`}</div>
        </div>
      </div>

      <div className="absolute bottom-1 right-1/4 hidden lg:block animate-float-delayed z-11">
        <div className="bg-gray-900/90 backdrop-blur-xl border border-purple-400/50 rounded-xl p-6 text-purple-400 font-mono text-sm shadow-2xl hover:scale-105 transition-transform duration-300">
          <div className="text-cyan-400">function <span className="text-yellow-300">buildAmazingApps</span>() {`{`}</div>
          <div className="ml-4 text-green-300">return <span className="text-yellow-300">"✨ Magic happens here"</span>;</div>
          <div className="text-cyan-400">{`}`}</div>
        </div>
      </div>

      
    </section>
  );
}
