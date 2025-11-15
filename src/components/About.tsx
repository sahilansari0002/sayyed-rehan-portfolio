import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function About() {
  const aboutRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: aboutRef.current,
        start: "top 70%",
        end: "bottom 30%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(textRef.current,
      { x: -100, opacity: 0, rotationY: 15 },
      { x: 0, opacity: 1, rotationY: 0, duration: 1.2, ease: "power3.out" }
    )
    .fromTo(avatarRef.current,
      { x: 100, opacity: 0, rotationY: -15, scale: 0.8 },
      { x: 0, opacity: 1, rotationY: 0, scale: 1, duration: 1.2, ease: "power3.out" },
      "-=0.8"
    )
    .fromTo(statsRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    );

    // Enhanced floating animation for avatar
    gsap.to(avatarRef.current, {
      y: -15,
      rotation: 2,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut"
    });
  }, []);

  return (
    <section id="about" ref={aboutRef} className="py-20 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-cyan-900/20 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-20 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Get to know my journey as a Java Full Stack Developer
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div ref={textRef} className="space-y-8">
            <div className="prose prose-lg text-gray-300 max-w-none">
              <p className="text-xl leading-relaxed bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                👋✨ I'm <span className="text-cyan-400 font-bold text-2xl">Sayyed Rehan</span>, a passionate Java Full Stack Developer with expertise in both front-end and back-end development. My journey in web development has been driven by curiosity, creativity, and a commitment to building impactful digital solutions.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 my-8">
                <div className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 backdrop-blur-sm rounded-xl p-6 border border-cyan-400/20 hover:scale-105 transition-transform duration-300">
                  <h4 className="text-cyan-400 font-bold text-lg mb-3">🚀 What I Do</h4>
                  <p className="text-gray-300">
                    I specialize in creating responsive, user-friendly web applications using modern technologies like <span className="text-cyan-400 font-semibold">Java, Spring Boot, React.js, Node.js, and MongoDB</span>.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-xl p-6 border border-purple-400/20 hover:scale-105 transition-transform duration-300">
                  <h4 className="text-purple-400 font-bold text-lg mb-3">💡 My Approach</h4>
                  <p className="text-gray-300">
                    I believe in writing clean, maintainable code and staying updated with the latest industry trends. Focus on delivering solutions that are both functional and scalable.
                  </p>
                </div>
              </div>
              
              <p className="text-lg leading-relaxed bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                🎯 <strong className="text-purple-400">Current Focus:</strong><br />
                Currently, I'm expanding my expertise in <span className="text-cyan-400 font-semibold">microservices architecture, cloud technologies, and advanced React patterns</span>. I'm also passionate about contributing to open-source projects and sharing knowledge with the developer community.
              </p>
              
              <p className="text-lg leading-relaxed text-center bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 backdrop-blur-sm rounded-2xl p-6 border border-emerald-400/20">
                🌟 When I'm not coding, you'll find me exploring new technologies, reading tech blogs, or working on personal projects that challenge my skills and creativity.
              </p>
            </div>
          </div>
          
          <div ref={avatarRef} className="flex justify-center lg:justify-end">
            <div className="relative group">
              <div className="w-96 h-96 bg-gradient-to-br from-cyan-500/30 to-purple-500/30 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-white/20 shadow-2xl group-hover:shadow-cyan-500/30 transition-all duration-500">
                <div className="w-80 h-80 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center relative overflow-hidden border-4 border-white/10">
                  {/* Professional Photo */}
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img 
                      src="https://ik.imagekit.io/Sahilansari0002/me.jpg" 
                      alt="Sayyed Rehan - Java Full Stack Developer" 
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Enhanced Floating Tech Icons */}
                  <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm animate-bounce shadow-lg hover:scale-125 transition-transform duration-300 cursor-pointer">
                    ☕ Java
                  </div>
                  <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm animate-bounce shadow-lg hover:scale-125 transition-transform duration-300 cursor-pointer" style={{ animationDelay: "0.5s" }}>
                    ⚛️ React
                  </div>
                  <div className="absolute top-1/2 -left-8 w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-xs animate-bounce shadow-lg hover:scale-125 transition-transform duration-300 cursor-pointer" style={{ animationDelay: "1s" }}>
                    🟢 Node
                  </div>
                  <div className="absolute top-1/4 -right-8 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xs animate-bounce shadow-lg hover:scale-125 transition-transform duration-300 cursor-pointer" style={{ animationDelay: "1.5s" }}>
                    🍃 Spring
                  </div>
                </div>
              </div>
              
              {/* Enhanced Glowing Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 opacity-30 animate-pulse group-hover:opacity-50 transition-opacity duration-500"></div>
              <div className="absolute inset-2 rounded-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 opacity-20 animate-ping"></div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div ref={statsRef} className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-xl p-6 border border-cyan-400/20 hover:scale-105 transition-transform duration-300">
            <div className="text-3xl font-bold text-cyan-400 mb-2">1+</div>
            <div className="text-gray-300">Years Experience</div>
          </div>
          <div className="text-center bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-xl p-6 border border-purple-400/20 hover:scale-105 transition-transform duration-300">
            <div className="text-3xl font-bold text-purple-400 mb-2">5+</div>
            <div className="text-gray-300">Projects Completed</div>
          </div>
          <div className="text-center bg-gradient-to-br from-emerald-500/10 to-green-500/10 backdrop-blur-sm rounded-xl p-6 border border-emerald-400/20 hover:scale-105 transition-transform duration-300">
            <div className="text-3xl font-bold text-emerald-400 mb-2">7+</div>
            <div className="text-gray-300">Technologies</div>
          </div>
          <div className="text-center bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20 hover:scale-105 transition-transform duration-300">
            <div className="text-3xl font-bold text-yellow-400 mb-2">24/7</div>
            <div className="text-gray-300">Learning Mode</div>
          </div>
        </div>
      </div>
    </section>
  );
}
