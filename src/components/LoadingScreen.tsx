import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const loadingRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Initial animations
    tl.fromTo(logoRef.current,
      { scale: 0, rotation: -180, opacity: 0 },
      { scale: 1, rotation: 0, opacity: 1, duration: 1, ease: "back.out(1.7)" }
    )
    .fromTo(progressRef.current,
      { width: "0%" },
      { width: "100%", duration: 2, ease: "power2.inOut" },
      "-=0.5"
    )
    .to(loadingRef.current,
      { 
        opacity: 0, 
        scale: 1.1,
        duration: 0.8, 
        ease: "power2.inOut",
        onComplete: () => {
          setTimeout(onComplete, 100);
        }
      },
      "+=0.5"
    );

    // Floating particles animation
    gsap.to(particlesRef.current?.children || [], {
      y: -20,
      duration: 2,
      repeat: -1,
      yoyo: true,
      stagger: 0.2,
      ease: "power2.inOut"
    });

  }, [onComplete]);

  return (
    <div 
      ref={loadingRef}
      className="fixed inset-0 z-50 bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex items-center justify-center"
    >
      {/* Animated Background Particles */}
      <div ref={particlesRef} className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="text-center z-10">
        {/* Animated Logo */}
        <div ref={logoRef} className="mb-8">
          <div className="relative">
            <div className="w-32 h-32 mx-auto bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center mb-4">
              <div className="text-4xl font-bold text-white">SR</div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 opacity-20 animate-ping"></div>
            </div>
            
            {/* Rotating Tech Icons */}
            <div className="absolute inset-0 animate-spin" style={{ animationDuration: '10s' }}>
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                ☕
              </div>
              <div className="absolute top-1/2 -right-2 transform -translate-y-1/2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                ⚛️
              </div>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                🟢
              </div>
              <div className="absolute top-1/2 -left-2 transform -translate-y-1/2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                🟨
              </div>
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
          Sayyed Rehan
        </h2>
        <p className="text-gray-300 mb-8">Java Full Stack Developer</p>

        {/* Progress Bar */}
        <div className="w-64 mx-auto">
          <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
            <div 
              ref={progressRef}
              className="h-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all duration-300"
            ></div>
          </div>
          <p className="text-sm text-gray-400">Loading amazing portfolio...</p>
        </div>

        {/* Code Animation */}
        <div className="mt-8 text-cyan-400 font-mono text-sm opacity-60">
          <div className="animate-pulse">
            {'<'} Building awesome experiences {'/>'} 
          </div>
        </div>
      </div>
    </div>
  );
}
