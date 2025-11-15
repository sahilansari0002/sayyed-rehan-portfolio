import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    
    // Camera setup with cinematic positioning
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 2, 8);

    // Renderer setup with optimizations
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;
    
    mountRef.current.appendChild(renderer.domElement);

    // Gradient background
    const gradientTexture = new THREE.CanvasTexture(createGradientCanvas());
    scene.background = gradientTexture;

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0x404040, 0.3);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x00f5ff, 1);
    directionalLight.position.set(5, 5, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    scene.add(directionalLight);

    const rimLight = new THREE.DirectionalLight(0xff00ff, 0.8);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    // Create laptop model
    const laptop = createLaptop();
    laptop.position.set(0, 0, 0);
    scene.add(laptop);

    // Create rotating cube with tech logos
    const techCube = createTechCube();
    techCube.position.set(-4, 2, -2);
    scene.add(techCube);

    // Create floating code cards
    const codeCards = createCodeCards();
    codeCards.forEach(card => scene.add(card));

    // Create particle system
    const particles = createParticleSystem();
    scene.add(particles);

    // Animation variables
    let time = 0;
    const clock = new THREE.Clock();

    // Animation loop
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);
      
      const delta = clock.getDelta();
      time += delta;

      // Rotate tech cube
      if (techCube) {
        techCube.rotation.x += 0.005;
        techCube.rotation.y += 0.01;
      }

      // Animate code cards in orbit
      codeCards.forEach((card, index) => {
        const angle = time * 0.3 + (index * Math.PI * 2) / codeCards.length;
        const radius = 6;
        card.position.x = Math.cos(angle) * radius;
        card.position.z = Math.sin(angle) * radius;
        card.position.y = Math.sin(time + index) * 0.5 + 1;
        card.rotation.y = angle + Math.PI / 2;
      });

      // Animate laptop hover
      if (laptop) {
        laptop.position.y = Math.sin(time * 0.8) * 0.2;
        laptop.rotation.y = Math.sin(time * 0.3) * 0.1;
      }

      // Animate particles
      if (particles) {
        particles.rotation.y += 0.001;
        const positions = particles.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < positions.length; i += 3) {
          positions[i + 1] += Math.sin(time + i) * 0.001;
        }
        particles.geometry.attributes.position.needsUpdate = true;
      }

      // Cinematic camera movement
      camera.position.x = Math.sin(time * 0.1) * 2;
      camera.position.y = 2 + Math.cos(time * 0.15) * 0.5;
      camera.lookAt(0, 0, 0);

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
      
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      // Dispose of Three.js resources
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

  // Helper function to create gradient background
  function createGradientCanvas(): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(0.5, '#16213e');
    gradient.addColorStop(1, '#0f3460');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
    
    return canvas;
  }

  // Create laptop model
  function createLaptop(): THREE.Group {
    const laptop = new THREE.Group();

    // Laptop base
    const baseGeometry = new THREE.BoxGeometry(3, 0.2, 2);
    const baseMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x2a2a2a,
      metalness: 0.8,
      roughness: 0.2,
    });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.castShadow = true;
    base.receiveShadow = true;
    laptop.add(base);

    // Laptop screen
    const screenGeometry = new THREE.BoxGeometry(2.8, 1.8, 0.1);
    const screenMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x000000,
      metalness: 0.1,
      roughness: 0.1,
    });
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.set(0, 1, -0.9);
    screen.rotation.x = -0.2;
    screen.castShadow = true;
    laptop.add(screen);

    // Screen glow
    const screenGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 1.6),
      new THREE.MeshBasicMaterial({
        color: 0x00f5ff,
        transparent: true,
        opacity: 0.3,
      })
    );
    screenGlow.position.set(0, 1, -0.85);
    screenGlow.rotation.x = -0.2;
    laptop.add(screenGlow);

    // Keyboard keys (simplified)
    for (let i = 0; i < 20; i++) {
      const keyGeometry = new THREE.BoxGeometry(0.1, 0.05, 0.1);
      const keyMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x404040,
        emissive: 0x001122,
        emissiveIntensity: 0.2,
      });
      const key = new THREE.Mesh(keyGeometry, keyMaterial);
      key.position.set(
        (i % 10 - 4.5) * 0.2,
        0.125,
        Math.floor(i / 10) * 0.2 - 0.3
      );
      laptop.add(key);
    }

    return laptop;
  }

  // Create tech cube
  function createTechCube(): THREE.Mesh {
    const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    
    // Create materials for each face with tech logos
    const materials = [
      createTextMaterial('React', 0x61dafb),
      createTextMaterial('Java', 0xf89820),
      createTextMaterial('Node', 0x68a063),
      createTextMaterial('JS', 0xf7df1e),
      createTextMaterial('CSS', 0x1572b6),
      createTextMaterial('HTML', 0xe34f26),
    ];

    const cube = new THREE.Mesh(geometry, materials);
    cube.castShadow = true;

    // Add wireframe glow
    const wireframe = new THREE.WireframeGeometry(geometry);
    const line = new THREE.LineSegments(
      wireframe,
      new THREE.LineBasicMaterial({ 
        color: 0x00f5ff, 
        transparent: true, 
        opacity: 0.3 
      })
    );
    cube.add(line);

    return cube;
  }

  // Create text material for cube faces
  function createTextMaterial(text: string, color: number): THREE.MeshBasicMaterial {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, 256, 256);
    
    ctx.fillStyle = `#${color.toString(16).padStart(6, '0')}`;
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 128);
    
    const texture = new THREE.CanvasTexture(canvas);
    return new THREE.MeshBasicMaterial({ map: texture });
  }

  // Create floating code cards
  function createCodeCards(): THREE.Mesh[] {
    const cards: THREE.Mesh[] = [];
    const codeSnippets = [
      'const dev = {\n  name: "Rehan",\n  skills: ["Java"]\n}',
      'function build() {\n  return "Amazing";\n}',
      'class Developer {\n  constructor() {\n    this.passion = true;\n  }\n}',
      'const future = async () => {\n  await innovation();\n}'
    ];

    codeSnippets.forEach((code, index) => {
      const cardGeometry = new THREE.PlaneGeometry(2, 1.5);
      const cardMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x1a1a1a,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
      });
      
      const card = new THREE.Mesh(cardGeometry, cardMaterial);
      
      // Add code text
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 384;
      
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = 'rgba(26, 26, 26, 0.9)';
      ctx.fillRect(0, 0, 512, 384);
      
      ctx.fillStyle = '#00f5ff';
      ctx.font = '16px monospace';
      const lines = code.split('\n');
      lines.forEach((line, i) => {
        ctx.fillText(line, 20, 40 + i * 25);
      });
      
      const texture = new THREE.CanvasTexture(canvas);
      card.material.map = texture;
      
      cards.push(card);
    });

    return cards;
  }

  // Create particle system
  function createParticleSystem(): THREE.Points {
    const particleCount = 200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Random positions in a sphere
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 20;
      
      // Cyan to purple gradient colors
      const t = Math.random();
      colors[i3] = t * 0.5 + 0.5; // R
      colors[i3 + 1] = 0.8; // G
      colors[i3 + 2] = 1; // B
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    return new THREE.Points(geometry, material);
  }

  return (
    <div 
      ref={mountRef} 
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
}
