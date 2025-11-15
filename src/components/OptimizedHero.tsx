import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function OptimizedHero() {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationIdRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mountRef.current) return;

    // Optimized scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    
    // Camera with optimal FOV
    const camera = new THREE.PerspectiveCamera(
      50, // Reduced FOV for better performance
      window.innerWidth / window.innerHeight,
      0.1,
      50 // Reduced far plane
    );
    camera.position.set(0, 1, 10);

    // Highly optimized renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: window.devicePixelRatio < 2, // Conditional antialiasing
      alpha: true,
      powerPreference: "high-performance",
      stencil: false, // Disable stencil buffer
      depth: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = false; // Disable shadows for performance
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;
    
    mountRef.current.appendChild(renderer.domElement);

    // Lightweight gradient background
    scene.background = createOptimizedBackground();

    // Minimal lighting setup
    const ambientLight = new THREE.AmbientLight(0x1a1a2e, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x00f5ff, 1.5);
    keyLight.position.set(5, 3, 2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff00aa, 0.8);
    rimLight.position.set(-3, 2, -2);
    scene.add(rimLight);

    // Create optimized 3D objects
    const laptop = createOptimizedLaptop();
    laptop.position.set(1.5, 0, 0);
    scene.add(laptop);

    const techCube = createOptimizedTechCube();
    techCube.position.set(-3, 0.5, -1);
    scene.add(techCube);

    const codeBlocks = createOptimizedCodeBlocks();
    codeBlocks.forEach(block => scene.add(block));

    const particles = createOptimizedParticles();
    scene.add(particles);

    // Animation variables
    let time = 0;
    const clock = new THREE.Clock();

    // Smooth mouse tracking
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Optimized animation loop
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);
      
      const delta = clock.getDelta();
      time += delta;

      // Gentle camera parallax
      const targetX = mouseRef.current.x * 0.3;
      const targetY = mouseRef.current.y * 0.2;
      
      camera.position.x += (targetX - camera.position.x) * 0.01;
      camera.position.y += (1 + targetY - camera.position.y) * 0.01;
      camera.lookAt(0, 0, 0);

      // Smooth laptop animation
      if (laptop) {
        laptop.position.y = Math.sin(time * 0.5) * 0.2;
        laptop.rotation.y = Math.sin(time * 0.3) * 0.08;
        laptop.rotation.z = Math.cos(time * 0.4) * 0.03;
        
        // Animated screen glow
        const screenGlow = laptop.getObjectByName('screenGlow') as THREE.Mesh;
        if (screenGlow && screenGlow.material instanceof THREE.MeshBasicMaterial) {
          screenGlow.material.opacity = 0.4 + Math.sin(time * 2) * 0.1;
        }
      }

      // Smooth tech cube rotation
      if (techCube) {
        techCube.rotation.x += 0.006;
        techCube.rotation.y += 0.008;
        techCube.position.y = 0.5 + Math.sin(time * 0.6) * 0.15;
      }

      // Gentle code block orbiting
      codeBlocks.forEach((block, index) => {
        const angle = time * 0.2 + (index * Math.PI * 2) / codeBlocks.length;
        const radius = 5 + Math.sin(time * 0.3 + index) * 0.3;
        
        block.position.x = Math.cos(angle) * radius;
        block.position.z = Math.sin(angle) * radius;
        block.position.y = Math.sin(time * 0.4 + index) * 0.5 + 1.5;
        
        block.lookAt(0, block.position.y, 0);
        block.rotation.y += Math.PI;
      });

      // Subtle particle animation
      if (particles) {
        particles.rotation.y += 0.001;
        const positions = particles.geometry.attributes.position.array as Float32Array;
        
        for (let i = 0; i < positions.length; i += 3) {
          positions[i + 1] += Math.sin(time + i * 0.01) * 0.001;
        }
        
        particles.geometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Optimized resize handler
    const handleResize = () => {
      if (!camera || !renderer) return;
      
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      // Dispose resources
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      
      renderer.dispose();
    };
  }, []);

  // Optimized gradient background
  function createOptimizedBackground(): THREE.Color {
    // Use solid color instead of texture for better performance
    return new THREE.Color(0x0f0f23);
  }

  // Lightweight laptop model
  function createOptimizedLaptop(): THREE.Group {
    const laptop = new THREE.Group();

    // Simplified laptop base
    const baseGeometry = new THREE.BoxGeometry(3, 0.2, 2);
    const baseMaterial = new THREE.MeshLambertMaterial({
      color: 0x1a1a1a,
    });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    laptop.add(base);

    // Simplified screen
    const screenGeometry = new THREE.BoxGeometry(2.8, 1.8, 0.05);
    const screenMaterial = new THREE.MeshLambertMaterial({
      color: 0x000000,
    });
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.set(0, 1, -0.9);
    screen.rotation.x = -0.1;
    laptop.add(screen);

    // Optimized screen glow
    const glowGeometry = new THREE.PlaneGeometry(2.6, 1.6);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x00f5ff,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
    });
    const screenGlow = new THREE.Mesh(glowGeometry, glowMaterial);
    screenGlow.name = 'screenGlow';
    screenGlow.position.set(0, 1, -0.85);
    screenGlow.rotation.x = -0.1;
    laptop.add(screenGlow);

    // Code reflection on screen
    const codeTexture = createCodeReflection();
    const codeMaterial = new THREE.MeshBasicMaterial({
      map: codeTexture,
      transparent: true,
      opacity: 0.6,
    });
    const codeReflection = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 1.4),
      codeMaterial
    );
    codeReflection.position.set(0, 1, -0.84);
    codeReflection.rotation.x = -0.1;
    laptop.add(codeReflection);

    // Neon edges
    const edgeGeometry = new THREE.EdgesGeometry(baseGeometry);
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x00aaff,
      transparent: true,
      opacity: 0.5,
    });
    const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
    laptop.add(edges);

    return laptop;
  }

  // Optimized tech cube
  function createOptimizedTechCube(): THREE.Mesh {
    const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    
    // Simplified materials
    const materials = [
      new THREE.MeshLambertMaterial({ color: 0x61dafb }), // React
      new THREE.MeshLambertMaterial({ color: 0xf89820 }), // Java
      new THREE.MeshLambertMaterial({ color: 0x68a063 }), // Node
      new THREE.MeshLambertMaterial({ color: 0xf7df1e }), // JS
      new THREE.MeshLambertMaterial({ color: 0x1572b6 }), // CSS
      new THREE.MeshLambertMaterial({ color: 0x336791 }), // SQL
    ];

    const cube = new THREE.Mesh(geometry, materials);

    // Optimized wireframe
    const wireframeGeometry = new THREE.EdgesGeometry(geometry);
    const wireframeMaterial = new THREE.LineBasicMaterial({
      color: 0x00f5ff,
      transparent: true,
      opacity: 0.4,
    });
    const wireframe = new THREE.LineSegments(wireframeGeometry, wireframeMaterial);
    cube.add(wireframe);

    return cube;
  }

  // Lightweight code blocks
  function createOptimizedCodeBlocks(): THREE.Mesh[] {
    const blocks: THREE.Mesh[] = [];
    const codeSnippets = [
      { color: 0x00f5ff, text: 'HTML' },
      { color: 0xff00aa, text: 'CSS' },
      { color: 0x00ff88, text: 'JS' },
      { color: 0xffaa00, text: 'React' },
    ];

    codeSnippets.forEach((snippet, index) => {
      const geometry = new THREE.PlaneGeometry(1.5, 1);
      const material = new THREE.MeshBasicMaterial({
        color: snippet.color,
        transparent: true,
        opacity: 0.7,
        side: THREE.DoubleSide,
      });
      
      const block = new THREE.Mesh(geometry, material);
      
      // Add subtle glow
      const glowGeometry = new THREE.PlaneGeometry(1.7, 1.2);
      const glowMaterial = new THREE.MeshBasicMaterial({
        color: snippet.color,
        transparent: true,
        opacity: 0.1,
        side: THREE.DoubleSide,
      });
      const glow = new THREE.Mesh(glowGeometry, glowMaterial);
      glow.position.z = -0.01;
      block.add(glow);
      
      blocks.push(block);
    });

    return blocks;
  }

  // Optimized particle system
  function createOptimizedParticles(): THREE.Points {
    const particleCount = window.innerWidth < 768 ? 50 : 100; // Reduced count
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Distribute in a smaller area
      positions[i3] = (Math.random() - 0.5) * 15;
      positions[i3 + 1] = (Math.random() - 0.5) * 10;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0x00f5ff,
      size: 0.05,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    return new THREE.Points(geometry, material);
  }

  // Create code reflection texture
  function createCodeReflection(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 192;
    
    const ctx = canvas.getContext('2d')!;
    
    // Dark background
    ctx.fillStyle = 'rgba(0, 20, 40, 0.8)';
    ctx.fillRect(0, 0, 256, 192);
    
    // Animated code lines
    ctx.fillStyle = '#00f5ff';
    ctx.font = '12px monospace';
    ctx.textAlign = 'left';
    
    const codeLines = [
      'const dev = {',
      '  name: "Rehan",',
      '  skills: ["Java", "React"]',
      '};',
      '',
      'function build() {',
      '  return "Amazing";',
      '}'
    ];
    
    codeLines.forEach((line, i) => {
      ctx.fillText(line, 10, 20 + i * 16);
    });
    
    return new THREE.CanvasTexture(canvas);
  }

  return (
    <div 
      ref={mountRef} 
      className="fixed inset-0 pointer-events-none z-0"
      style={{ 
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
        filter: 'contrast(1.05) brightness(1.02)'
      }}
    />
  );
}
