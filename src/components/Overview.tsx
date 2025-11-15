import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Overview() {
  const overviewRef = useRef<HTMLDivElement>(null);
  const titlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const titles = [
      "Java Developer",
      "Web Developer", 
      "React Developer",
      "Backend Developer",
      "MERN Stack Developer"
    ];

    let currentIndex = 0;
    
    const animateTitle = () => {
      if (titlesRef.current) {
        gsap.to(titlesRef.current, {
          y: -20,
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
          onComplete: () => {
            currentIndex = (currentIndex + 1) % titles.length;
            if (titlesRef.current) {
              titlesRef.current.textContent = titles[currentIndex];
              gsap.fromTo(titlesRef.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
              );
            }
          }
        });
      }
    };

    // Initial setup
    if (titlesRef.current) {
      titlesRef.current.textContent = titles[0];
    }

    // Start animation cycle
    const interval = setInterval(animateTitle, 3000);

    // ScrollTrigger animation
    gsap.fromTo(overviewRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: overviewRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={overviewRef} className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="relative">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            I'm a{" "}
            <span
              ref={titlesRef}
              className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
            >
              Java Developer
            </span>
          </h2>
          
          <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-xl rounded-full"></div>
        </div>
        
        <p className="text-xl text-gray-300 mt-8 max-w-2xl mx-auto">
          Passionate about creating innovative solutions that bridge the gap between 
          beautiful user interfaces and robust backend systems.
        </p>
      </div>
    </section>
  );
}
