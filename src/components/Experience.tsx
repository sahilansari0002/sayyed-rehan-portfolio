import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Experience() {
  const experienceRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(card,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );

        // Hover animations
        const handleMouseEnter = () => {
          gsap.to(card, {
            scale: 1.05,
            rotationY: 5,
            z: 50,
            duration: 0.3,
            ease: "power2.out"
          });
        };

        const handleMouseLeave = () => {
          gsap.to(card, {
            scale: 1,
            rotationY: 0,
            z: 0,
            duration: 0.3,
            ease: "power2.out"
          });
        };

        card.addEventListener("mouseenter", handleMouseEnter);
        card.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          card.removeEventListener("mouseenter", handleMouseEnter);
          card.removeEventListener("mouseleave", handleMouseLeave);
        };
      }
    });
  }, []);

  const experiences = [
    {
      title: "Freelance Frontend Developer",
      company: "Self-employed",
      period: "Jul 2025 – Present",
      description: [
        "Built responsive web apps using React.js, Tailwind, GSAP",
        "Developed landing pages & portfolios",
        "API integration, form validation, scroll effects",
        "Pixel-perfect UI from Figma/Adobe XD"
      ],
      color: "from-cyan-500 to-blue-500"
    },
    {
      title: "Open Source Contributor",
      company: "Hacktoberfest 2025 & GitHub",
      period: "Mar 2025 - Present",
      description: [
        "Fixed bugs and improved documentation",
"Added new features to existing projects",
"Helped maintain community-driven projects",
"Mentored new contributors and first-time participants"

      ],
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <section id="experience" ref={experienceRef} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          What I Have Done So Far
        </h2>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-400 to-purple-400 hidden lg:block"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                ref={el => { if (el) cardsRef.current[index] = el; }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } flex-col lg:gap-12 gap-6`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full border-4 border-gray-900 z-10 hidden lg:block"></div>
                
                {/* Card */}
                <div className="lg:w-5/12 w-full">
                  <div className="relative group">
                    <div className={`absolute inset-0 bg-gradient-to-r ${exp.color} rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300`}></div>
                    <div className="relative bg-gray-800/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-3 h-3 bg-gradient-to-r ${exp.color} rounded-full`}></div>
                        <span className="text-gray-400 text-sm font-medium">{exp.period}</span>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                      <h4 className={`text-lg font-semibold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent mb-4`}>
                        {exp.company}
                      </h4>
                      
                      <ul className="space-y-2">
                        {exp.description.map((item, i) => (
                          <li key={i} className="text-gray-300 flex items-start gap-2">
                            <span className={`w-2 h-2 bg-gradient-to-r ${exp.color} rounded-full mt-2 flex-shrink-0`}></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                {/* Spacer for timeline */}
                <div className="lg:w-5/12 hidden lg:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
