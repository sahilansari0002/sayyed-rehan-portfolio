import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { toast } from "sonner";

export default function Contact() {
  const contactRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [terminalLines, setTerminalLines] = useState<string[]>([
    "$ whoami",
    "sayyed-rehan",
    "$ status",
    "Ready to collaborate ✨"
  ]);

  // Web3Forms access key - you'll need to replace this with your actual key
  const WEB3FORMS_ACCESS_KEY = "3d8ae2b7-da18-4a7d-b92c-73dfffe583df";

  useEffect(() => {
    gsap.fromTo(contactRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Terminal typing animation
    const terminalAnimation = () => {
      const terminal = terminalRef.current;
      if (terminal) {
        gsap.to(terminal, {
          opacity: 1,
          duration: 0.5,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut"
        });
      }
    };
    terminalAnimation();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const addTerminalLine = (line: string) => {
    setTerminalLines(prev => [...prev, line]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Enhanced developer-style submission animation
    addTerminalLine("$ npm run send-message");
    addTerminalLine("📦 Installing dependencies...");
    
    // Animate button with code-like transformation
    gsap.to(buttonRef.current, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    });

    try {
      // Simulate compilation steps
      await new Promise(resolve => setTimeout(resolve, 800));
      addTerminalLine("✅ Dependencies installed");
      addTerminalLine("🔧 Compiling message...");
      
      await new Promise(resolve => setTimeout(resolve, 600));
      addTerminalLine("📡 Establishing connection...");
      
      await new Promise(resolve => setTimeout(resolve, 400));
      addTerminalLine("🚀 Deploying message to Web3Forms...");

      // Submit to Web3Forms
      const formDataToSend = new FormData();
      formDataToSend.append("access_key", WEB3FORMS_ACCESS_KEY);
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("subject", formData.subject);
      formDataToSend.append("message", formData.message);
      formDataToSend.append("from_name", "Portfolio Contact Form");
      formDataToSend.append("redirect", "false");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSend
      });

      const result = await response.json();

      if (result.success) {
        addTerminalLine("✨ Message deployed successfully!");
        addTerminalLine("📬 Sayyed will respond soon...");
        
        toast.success("🎉 Message compiled and sent successfully! I'll get back to you soon.", {
          duration: 5000,
          style: {
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            border: '1px solid #06b6d4',
            color: '#f0f9ff'
          }
        });
        
        setFormData({ name: "", email: "", subject: "", message: "" });
        
        // Success animation with code particles
        gsap.to(formRef.current, {
          scale: 1.02,
          duration: 0.3,
          yoyo: true,
          repeat: 1,
          ease: "power2.inOut"
        });

        // Reset terminal after success
        setTimeout(() => {
          setTerminalLines([
            "$ whoami",
            "sayyed-rehan",
            "$ status", 
            "Message received! 📨"
          ]);
        }, 3000);
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
    } catch (error) {
      addTerminalLine("❌ Error: Message deployment failed");
      addTerminalLine("🔄 Please try again...");
      
      toast.error("💥 Compilation failed! Please debug and try again.", {
        duration: 4000,
        style: {
          background: 'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
          border: '1px solid #ef4444',
          color: '#fef2f2'
        }
      });
      
      console.error("Contact form error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={contactRef} className="py-20 px-4 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/50 via-purple-900/30 to-cyan-900/50 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-20 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Let's Build Something Amazing Together
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Enhanced Contact Info */}
          <div className="space-y-10">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-2xl">
              <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-4xl">🤝</span>
                Get In Touch
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                I'm always open to discussing new opportunities, interesting projects, 
                or just having a chat about technology. Let's create something extraordinary together!
              </p>
            </div>
            
            <div className="space-y-6">
              <a 
                href="mailto:sayyedrehan0019@gmail.com"
                className="group flex items-center gap-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-xl p-6 border border-cyan-400/20 hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl group-hover:rotate-12 transition-transform duration-300">
                  📧
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Email</h4>
                  <p className="text-cyan-300 text-lg">sayyedrehan0019@gmail.com</p>
                </div>
              </a>
              
              <a 
                href="tel:+917030124436"
                className="group flex items-center gap-6 bg-gradient-to-r from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-xl p-6 border border-green-400/20 hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/20"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-2xl group-hover:rotate-12 transition-transform duration-300">
                  📱
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Phone</h4>
                  <p className="text-green-300 text-lg">+91 7030124436</p>
                </div>
              </a>
              
              <div className="group flex items-center gap-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-xl p-6 border border-purple-400/20 hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl group-hover:rotate-12 transition-transform duration-300">
                  📍
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Location</h4>
                  <p className="text-purple-300 text-lg">India 🇮🇳</p>
                </div>
              </div>
            </div>
            
            {/* Enhanced Terminal */}
            <div className="bg-gray-900/90 backdrop-blur-xl rounded-xl border border-green-400/30 overflow-hidden shadow-2xl">
              <div className="bg-gray-800 px-4 py-2 flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-400 text-sm ml-2">terminal</span>
              </div>
              <div ref={terminalRef} className="p-6 font-mono text-sm space-y-2 h-48 overflow-y-auto">
                {terminalLines.map((line, index) => (
                  <div key={index} className={`${line.startsWith('$') ? 'text-green-400' : 'text-gray-300'} ${line.includes('✅') || line.includes('✨') ? 'text-green-400' : ''} ${line.includes('❌') ? 'text-red-400' : ''} ${line.includes('📡') || line.includes('🚀') ? 'text-cyan-400' : ''}`}>
                    {line}
                  </div>
                ))}
                <div className="text-green-400 animate-pulse">█</div>
              </div>
            </div>
          </div>
          
          {/* Enhanced Contact Form */}
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-2xl">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">Send Message</h3>
              <p className="text-gray-400 font-mono text-sm">{'> execute_contact_protocol()'}</p>
            </div>

            {/* Web3Forms Access Key Hidden Field */}
            <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
            <input type="hidden" name="from_name" value="Portfolio Contact Form" />
            <input type="hidden" name="redirect" value="false" />

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                required
                className="relative w-full px-6 py-4 bg-gray-800/70 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all duration-300 hover:bg-gray-800/90"
              />
            </div>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your Email"
                required
                className="relative w-full px-6 py-4 bg-gray-800/70 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all duration-300 hover:bg-gray-800/90"
              />
            </div>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Subject"
                required
                className="relative w-full px-6 py-4 bg-gray-800/70 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all duration-300 hover:bg-gray-800/90"
              />
            </div>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Your Message"
                rows={6}
                required
                className="relative w-full px-6 py-4 bg-gray-800/70 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all duration-300 resize-none hover:bg-gray-800/90"
              ></textarea>
            </div>
            
            {/* Revolutionary Send Button */}
            <button
              ref={buttonRef}
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full px-8 py-6 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-xl text-white font-bold text-lg transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/30 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden border border-white/20"
            >
              {/* Animated Background Layers */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 bg-white/5 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-500"></div>
              
              {/* Matrix-style Code Rain */}
              <div className="absolute inset-0 opacity-20 overflow-hidden">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute text-xs font-mono text-green-400 animate-pulse"
                    style={{
                      left: `${10 + i * 12}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${i * 0.2}s`,
                      animationDuration: '2s'
                    }}
                  >
                    {isSubmitting ? '1010' : '< />'}
                  </div>
                ))}
              </div>
              
              {/* Button Content */}
              <span className="relative z-10 flex items-center justify-center gap-4">
                {isSubmitting ? (
                  <div className="flex items-center gap-4">
                    {/* Advanced Loading Animation */}
                    <div className="relative">
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <div className="absolute inset-0 w-6 h-6 border-2 border-transparent border-r-cyan-400 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="font-mono text-sm">Compiling message...</span>
                      <div className="flex items-center gap-1 mt-1">
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    {/* Developer-themed send button */}
                    <div className="flex flex-col items-start">
                      <span className="font-mono text-lg">{'>'} deploy_message()</span>
                      <span className="text-sm opacity-80">Execute collaboration protocol</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl animate-bounce" style={{ animationDelay: '0s' }}>🚀</span>
                      <span className="text-xl animate-bounce" style={{ animationDelay: '0.1s' }}>💻</span>
                      <span className="text-xl animate-bounce" style={{ animationDelay: '0.2s' }}>📡</span>
                      <span className="text-lg animate-bounce" style={{ animationDelay: '0.3s' }}>✨</span>
                    </div>
                  </div>
                )}
              </span>
              
              {/* Particle Explosion Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full animate-ping"
                    style={{
                      left: `${15 + i * 6}%`,
                      top: `${20 + (i % 3) * 20}%`,
                      animationDelay: `${i * 0.1}s`,
                      animationDuration: '1.5s'
                    }}
                  />
                ))}
              </div>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
