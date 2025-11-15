import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Projects() {
  const projectsRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const projectCardsRef = useRef<HTMLDivElement[]>([]);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce application with React frontend and Spring Boot backend",
      image: "🛒",
      tech: ["Java", "Spring Boot", "React", "MySQL"],
      category: "fullstack",
      liveDemo: "#",
      sourceCode: "#"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative task management tool with real-time updates",
      image: "📋",
      tech: ["React", "Node.js", "MongoDB", "Socket.io"],
      category: "web",
      liveDemo: "#",
      sourceCode: "#"
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "Modern portfolio website with 3D animations and smooth interactions",
      image: "💼",
      tech: ["React", "GSAP", "Tailwind CSS"],
      category: "frontend",
      liveDemo: "#",
      sourceCode: "#"
    },
    {
      id: 4,
      title: "Weather Dashboard",
      description: "Real-time weather application with location-based forecasts",
      image: "🌤️",
      tech: ["JavaScript", "API Integration", "CSS3"],
      category: "frontend",
      liveDemo: "#",
      sourceCode: "#"
    },
    {
      id: 5,
      title: "Blog Management System",
      description: "Content management system with admin panel and user authentication",
      image: "📝",
      tech: ["Java", "Spring Boot", "Thymeleaf", "MySQL"],
      category: "fullstack",
      liveDemo: "#",
      sourceCode: "#"
    },
    {
      id: 6,
      title: "Chat Application",
      description: "Real-time messaging app with group chats and file sharing",
      image: "💬",
      tech: ["React", "Node.js", "Socket.io", "MongoDB"],
      category: "web",
      liveDemo: "#",
      sourceCode: "#"
    }
  ];

  const filters = [
    { id: "all", label: "All" },
    { id: "web", label: "Web" },
    { id: "fullstack", label: "Full Stack" },
    { id: "frontend", label: "Frontend" }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  useEffect(() => {
    // Animate project cards
    projectCardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(card,
          { scale: 0, opacity: 0, rotationY: 45 },
          {
            scale: 1,
            opacity: 1,
            rotationY: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: "back.out(1.7)"
          }
        );
      }
    });
  }, [activeFilter]);

  useEffect(() => {
    gsap.fromTo(projectsRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: projectsRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  return (
    <section id="projects" ref={projectsRef} className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Things I've Built
        </h2>
        
        <p className="text-xl text-gray-300 text-center mb-12 max-w-4xl mx-auto">
          Here are some of the projects I've built using modern web technologies. From frontend animations 
          to backend logic, these works reflect my hands-on experience in building scalable and maintainable web applications.
        </p>
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === filter.id
                  ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg"
                  : "bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-600"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              ref={el => { if (el) projectCardsRef.current[index] = el; }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-gray-800/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 hover:scale-105">
                {/* Project Image/Icon */}
                <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-6xl">
                  {project.image}
                </div>
                
                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.description}</p>
                  
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full text-xs text-cyan-300 border border-cyan-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <a
                      href={project.liveDemo}
                      className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-500 text-white py-2 px-4 rounded-lg text-center text-sm font-semibold hover:scale-105 transition-transform duration-200"
                    >
                      Live Demo
                    </a>
                    <a
                      href={project.sourceCode}
                      className="flex-1 border border-cyan-400 text-cyan-400 py-2 px-4 rounded-lg text-center text-sm font-semibold hover:bg-cyan-400 hover:text-gray-900 transition-all duration-200"
                    >
                      Source Code
                    </a>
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
