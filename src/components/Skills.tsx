import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Skills() {
  const skillsRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("all");
  const skillCardsRef = useRef<HTMLDivElement[]>([]);

  const skills = {
    all: [
      { name: "Java", level: 90, color: "from-orange-500 to-red-500", icon: "☕" },
      { name: "Spring Boot", level: 85, color: "from-green-500 to-emerald-500", icon: "🍃" },
      { name: "React.js", level: 88, color: "from-blue-500 to-cyan-500", icon: "⚛️" },
      { name: "JavaScript", level: 92, color: "from-yellow-500 to-orange-500", icon: "🟨" },
      { name: "Node.js", level: 80, color: "from-green-600 to-green-400", icon: "🟢" },
      { name: "MongoDB", level: 75, color: "from-green-700 to-green-500", icon: "🍃" },
      { name: "MySQL", level: 82, color: "from-blue-600 to-blue-400", icon: "🗄️" },
      { name: "HTML/CSS", level: 95, color: "from-orange-500 to-pink-500", icon: "🎨" },
    ],
    frontend: [
      { name: "React.js", level: 88, color: "from-blue-500 to-cyan-500", icon: "⚛️" },
      { name: "JavaScript", level: 92, color: "from-yellow-500 to-orange-500", icon: "🟨" },
      { name: "HTML/CSS", level: 95, color: "from-orange-500 to-pink-500", icon: "🎨" },
      { name: "Tailwind CSS", level: 90, color: "from-cyan-500 to-blue-500", icon: "💨" },
    ],
    backend: [
      { name: "Java", level: 90, color: "from-orange-500 to-red-500", icon: "☕" },
      { name: "Spring Boot", level: 85, color: "from-green-500 to-emerald-500", icon: "🍃" },
      { name: "Node.js", level: 80, color: "from-green-600 to-green-400", icon: "🟢" },
      { name: "Express.js", level: 78, color: "from-gray-600 to-gray-400", icon: "🚀" },
    ],
    tools: [
      { name: "Git/GitHub", level: 88, color: "from-purple-500 to-pink-500", icon: "🔧" },
      { name: "REST APIs", level: 85, color: "from-indigo-500 to-purple-500", icon: "🔗" },
      { name: "MongoDB", level: 75, color: "from-green-700 to-green-500", icon: "🍃" },
      { name: "MySQL", level: 82, color: "from-blue-600 to-blue-400", icon: "🗄️" },
    ]
  };

  useEffect(() => {
    // Animate skill cards when tab changes
    skillCardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(card,
          { scale: 0, opacity: 0, rotationY: 180 },
          {
            scale: 1,
            opacity: 1,
            rotationY: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: "back.out(1.7)"
          }
        );
      }
    });
  }, [activeTab]);

  useEffect(() => {
    gsap.fromTo(skillsRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  const tabs = [
    { id: "all", label: "All Skills" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "tools", label: "Tools" }
  ];

  return (
    <section id="skills" ref={skillsRef} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Skills & Technologies
        </h2>
        
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg"
                  : "bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills[activeTab as keyof typeof skills].map((skill, index) => (
            <div
              key={skill.name}
              ref={el => { if (el) skillCardsRef.current[index] = el; }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300`}></div>
              <div className="relative bg-gray-800/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300 hover:scale-105">
                <div className="text-center">
                  <div className="text-4xl mb-4">{skill.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-4">{skill.name}</h3>
                  
                  {/* Skill Level Bar */}
                  <div className="relative">
                    <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                      <div
                        className={`h-2 bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-400">{skill.level}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
