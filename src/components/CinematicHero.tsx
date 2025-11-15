import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function CinematicHero() {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationIdRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup with optimizations
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    
    // Camera with cinematic positioning
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 2, 12);

    // Optimized renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: window.devicePixelRatio < 2,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    rendererRef.current = renderer;
    
    mountRef.current.appendChild(renderer.domElement);

    // Dark gradient background
    const gradientTexture = createGradientBackground();
    scene.background = gradientTexture;

    // Optimized lighting setup
    const ambientLight = new THREE.AmbientLight(0x1a1a2e, 0.4);
    scene.add(ambientLight);

    // Neon key light
    const keyLight = new THREE.DirectionalLight(0x00f5ff, 2);
    keyLight.position.set(8, 6, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.1;
    keyLight.shadow.camera.far = 50;
    scene.add(keyLight);

    // Purple rim light
    const rimLight = new THREE.DirectionalLight(0xff00aa, 1.5);
    rimLight.position.set(-6, 4, -3);
    scene.add(rimLight);

    // Create main objects
    const laptop = createFloatingLaptop();
    laptop.position.set(2, 0, 0);
    scene.add(laptop);

    const techCube = createTechCube();
    techCube.position.set(-4, 1, -2);
    scene.add(techCube);

    const codeBlocks = createOrbitingCodeBlocks();
    codeBlocks.forEach(block => scene.add(block));

    const particles = createParticleField();
    scene.add(particles);

    // Animation variables
    let time = 0;
    const clock = new THREE.Clock();

    // Mouse tracking for parallax
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Main animation loop
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);
      
      const delta = clock.getDelta();
      time += delta;

      // Smooth mouse parallax
      const targetX = mouseRef.current.x * 0.5;
      const targetY = mouseRef.current.y * 0.3;
      
      camera.position.x += (targetX - camera.position.x) * 0.02;
      camera.position.y += (2 + targetY - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);

      // Laptop floating animation
      if (laptop) {
        laptop.position.y = Math.sin(time * 0.6) * 0.3;
        laptop.rotation.y = Math.sin(time * 0.4) * 0.1;
        laptop.rotation.z = Math.cos(time * 0.3) * 0.05;
        
        // Reactive glow based on mouse
        const glowIntensity = 0.3 + Math.abs(mouseRef.current.x) * 0.2;
        const screenGlow = laptop.getObjectByName('screenGlow') as THREE.Mesh;
        if (screenGlow && screenGlow.material instanceof THREE.MeshBasicMaterial) {
          screenGlow.material.opacity = glowIntensity;
        }
      }

      // Tech cube rotation
      if (techCube) {
        techCube.rotation.x += 0.008;
        techCube.rotation.y += 0.012;
        techCube.position.y = 1 + Math.sin(time * 0.8) * 0.2;
      }

      // Orbiting code blocks
      codeBlocks.forEach((block, index) => {
        const angle = time * 0.3 + (index * Math.PI * 2) / codeBlocks.length;
        const radius = 7 + Math.sin(time + index) * 0.5;
        
        block.position.x = Math.cos(angle) * radius;
        block.position.z = Math.sin(angle) * radius;
        block.position.y = Math.sin(time * 0.5 + index) * 0.8 + 2;
        
        // Face the center while orbiting
        block.lookAt(0, block.position.y, 0);
        block.rotation.y += Math.PI;
      });

      // Animate particles
      if (particles) {
        particles.rotation.y += 0.002;
        const positions = particles.geometry.attributes.position.array as Float32Array;
        const colors = particles.geometry.attributes.color.array as Float32Array;
        
        for (let i = 0; i < positions.length; i += 3) {
          // Gentle floating motion
          positions[i + 1] += Math.sin(time * 2 + i * 0.01) * 0.002;
          
          // Color pulsing
          const pulse = Math.sin(time * 3 + i * 0.1) * 0.5 + 0.5;
          colors[i] = 0.2 + pulse * 0.3; // R
          colors[i + 1] = 0.8 + pulse * 0.2; // G
          colors[i + 2] = 1; // B
        }
        
        particles.geometry.attributes.position.needsUpdate = true;
        particles.geometry.attributes.color.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!camera || !renderer) return;
      
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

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

  // Create gradient background
  function createGradientBackground(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 400);
    gradient.addColorStop(0, '#0f0f23');
    gradient.addColorStop(0.4, '#1a1a2e');
    gradient.addColorStop(0.8, '#16213e');
    gradient.addColorStop(1, '#0f1419');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
    
    return new THREE.CanvasTexture(canvas);
  }

  // Create floating laptop with neon glow
  function createFloatingLaptop(): THREE.Group {
    const laptop = new THREE.Group();

    // Laptop base (optimized geometry)
    const baseGeometry = new THREE.BoxGeometry(4, 0.3, 2.5);
    const baseMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1a1a1a,
      metalness: 0.9,
      roughness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
    });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.castShadow = true;
    base.receiveShadow = true;
    laptop.add(base);

    // Screen
    const screenGeometry = new THREE.BoxGeometry(3.6, 2.2, 0.1);
    const screenMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x000000,
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.1,
    });
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.set(0, 1.3, -1.1);
    screen.rotation.x = -0.15;
    screen.castShadow = true;
    laptop.add(screen);

    // Neon screen glow
    const glowGeometry = new THREE.PlaneGeometry(3.4, 2);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x00f5ff,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide,
    });
    const screenGlow = new THREE.Mesh(glowGeometry, glowMaterial);
    screenGlow.name = 'screenGlow';
    screenGlow.position.set(0, 1.3, -1.05);
    screenGlow.rotation.x = -0.15;
    laptop.add(screenGlow);

    // Keyboard (simplified for performance)
    const keyboardGeometry = new THREE.PlaneGeometry(3.2, 1.8);
    const keyboardMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x2a2a2a,
      metalness: 0.3,
      roughness: 0.7,
    });
    const keyboard = new THREE.Mesh(keyboardGeometry, keyboardMaterial);
    keyboard.position.set(0, 0.16, 0.2);
    keyboard.rotation.x = -Math.PI / 2;
    laptop.add(keyboard);

    // Glowing edges
    const edgeGeometry = new THREE.EdgesGeometry(baseGeometry);
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x00aaff,
      transparent: true,
      opacity: 0.4,
    });
    const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
    laptop.add(edges);

    return laptop;
  }

  // Create tech cube with symbols
  function createTechCube(): THREE.Mesh {
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    
    // Create materials for each face
    const materials = [
      createTechFaceMaterial('React', 0x61dafb, '⚛️'),
      createTechFaceMaterial('Java', 0xf89820, '☕'),
      createTechFaceMaterial('Node', 0x68a063, '🟢'),
      createTechFaceMaterial('JS', 0xf7df1e, '🟨'),
      createTechFaceMaterial('CSS', 0x1572b6, '🎨'),
      createTechFaceMaterial('HTML', 0xe34f26, '📄'),
    ];

    const cube = new THREE.Mesh(geometry, materials);
    cube.castShadow = true;

    // Neon wireframe
    const wireframeGeometry = new THREE.EdgesGeometry(geometry);
    const wireframeMaterial = new THREE.LineBasicMaterial({
      color: 0x00f5ff,
      transparent: true,
      opacity: 0.6,
      linewidth: 2,
    });
    const wireframe = new THREE.LineSegments(wireframeGeometry, wireframeMaterial);
    cube.add(wireframe);

    return cube;
  }

  // Create tech face material
  function createTechFaceMaterial(text: string, color: number, emoji: string): THREE.MeshBasicMaterial {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    
    const ctx = canvas.getContext('2d')!;
    
    // Dark background with subtle gradient
    const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    gradient.addColorStop(0, '#2a2a2a');
    gradient.addColorStop(1, '#1a1a1a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
    
    // Neon border
    ctx.strokeStyle = `#${color.toString(16).padStart(6, '0')}`;
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 240, 240);
    
    // Emoji
    ctx.font = 'bold 60px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(emoji, 128, 100);
    
    // Text
    ctx.fillStyle = `#${color.toString(16).padStart(6, '0')}`;
    ctx.font = 'bold 24px Arial';
    ctx.fillText(text, 128, 180);
    
    const texture = new THREE.CanvasTexture(canvas);
    return new THREE.MeshBasicMaterial({ 
      map: texture,
      transparent: true,
    });
  }

  // Create orbiting code blocks
  function createOrbitingCodeBlocks(): THREE.Mesh[] {
    const blocks: THREE.Mesh[] = [];
    const codeSnippets = [
      { code: 'const dev = {\n  name: "Rehan",\n  stack: "Full"\n}', color: 0x00f5ff },
      { code: 'function build() {\n  return magic();\n}', color: 0xff00aa },
      { code: 'class Developer {\n  passion = true;\n}', color: 0x00ff88 },
      { code: 'await innovation()\n  .then(success)', color: 0xffaa00 },
    ];

    codeSnippets.forEach((snippet, index) => {
      const geometry = new THREE.PlaneGeometry(2.5, 1.8);
      const material = new THREE.MeshBasicMaterial({
        map: createCodeTexture(snippet.code, snippet.color),
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
      });
      
      const block = new THREE.Mesh(geometry, material);
      
      // Add glow effect
      const glowGeometry = new THREE.PlaneGeometry(2.7, 2);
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

  // Create code texture
  function createCodeTexture(code: string, color: number): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 384;
    
    const ctx = canvas.getContext('2d')!;
    
    // Dark background with border
    ctx.fillStyle = 'rgba(10, 10, 20, 0.95)';
    ctx.fillRect(0, 0, 512, 384);
    
    ctx.strokeStyle = `#${color.toString(16).padStart(6, '0')}`;
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, 492, 364);
    
    // Code text
    ctx.fillStyle = `#${color.toString(16).padStart(6, '0')}`;
    ctx.font = '18px "Courier New", monospace';
    ctx.textAlign = 'left';
    
    const lines = code.split('\n');
    lines.forEach((line, i) => {
      ctx.fillText(line, 30, 60 + i * 30);
    });
    
    return new THREE.CanvasTexture(canvas);
  }

  // Create particle field
  function createParticleField(): THREE.Points {
    const particleCount = window.innerWidth < 768 ? 150 : 300; // Reduce on mobile
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Distribute in sphere
      const radius = 15 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);
      
      // Neon colors
      const colorChoice = Math.random();
      if (colorChoice < 0.5) {
        colors[i3] = 0.2; colors[i3 + 1] = 0.8; colors[i3 + 2] = 1; // Cyan
      } else {
        colors[i3] = 1; colors[i3 + 1] = 0.2; colors[i3 + 2] = 0.8; // Magenta
      }
      
      sizes[i] = Math.random() * 3 + 1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    return new THREE.Points(geometry, material);
  }

  return (
    <div 
      ref={mountRef} 
      className="fixed inset-0 pointer-events-none z-0"
      style={{ 
        background: 'transparent',
        filter: 'contrast(1.1) brightness(1.05)'
      }}
    />
  );
}
