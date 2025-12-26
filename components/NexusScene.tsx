
import React, { useRef, useEffect } from 'react';

interface NexusSceneProps {
  pageIndex: number;
}

const NexusScene: React.FC<NexusSceneProps> = ({ pageIndex }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coreRef = useRef<any>(null);
  const warpRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => {
      const THREE = (window as any).THREE;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      cameraRef.current = camera;
      
      const renderer = new THREE.WebGLRenderer({ 
        canvas: canvasRef.current!, 
        alpha: true, 
        antialias: true 
      });
      renderer.setPixelRatio(window.devicePixelRatio);
      renderer.setSize(window.innerWidth, window.innerHeight);

      // --- HYPERSPACE WARP LINES ---
      const lineGeo = new THREE.BufferGeometry();
      const lineCount = 400;
      const linePos = new Float32Array(lineCount * 6);
      for(let i=0; i<lineCount; i++) {
        const x = (Math.random() - 0.5) * 50;
        const y = (Math.random() - 0.5) * 50;
        const z = (Math.random() - 0.5) * 100;
        linePos[i*6] = x; linePos[i*6+1] = y; linePos[i*6+2] = z;
        linePos[i*6+3] = x; linePos[i*6+4] = y; linePos[i*6+5] = z - 2;
      }
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
      const lineMat = new THREE.LineBasicMaterial({ color: 0x4f46e5, transparent: true, opacity: 0.3 });
      const lines = new THREE.LineSegments(lineGeo, lineMat);
      warpRef.current = lines;
      scene.add(lines);

      // --- DYNAMIC CORE ---
      const coreGeo = new THREE.IcosahedronGeometry(6, 4);
      const coreMat = new THREE.MeshPhongMaterial({ 
        color: 0x6366f1, 
        wireframe: true, 
        transparent: true, 
        opacity: 0.1,
        emissive: 0x4338ca
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      coreRef.current = core;
      scene.add(core);

      // --- FLOATING FRACTALS ---
      const fractals = new THREE.Group();
      for(let i=0; i<30; i++) {
        const m = new THREE.Mesh(
          new THREE.TetrahedronGeometry(Math.random() * 2, 0),
          new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true, transparent: true, opacity: 0.1 })
        );
        m.position.set(
          (Math.random()-0.5)*40,
          (Math.random()-0.5)*40,
          (Math.random()-0.5)*40
        );
        fractals.add(m);
      }
      scene.add(fractals);

      // Lighting
      const light1 = new THREE.PointLight(0xffffff, 1);
      light1.position.set(20, 20, 20);
      scene.add(light1);
      scene.add(new THREE.AmbientLight(0x101010));

      camera.position.z = 40;

      const animate = () => {
        requestAnimationFrame(animate);
        
        core.rotation.y += 0.002;
        core.rotation.x += 0.001;
        
        fractals.children.forEach((f: any, i: number) => {
          f.rotation.x += 0.01;
          f.position.y += Math.sin(Date.now() * 0.001 + i) * 0.005;
        });

        // Speed up lines if moving
        lines.position.z += 0.05;
        if(lines.position.z > 20) lines.position.z = 0;

        renderer.render(scene, camera);
      };
      animate();

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener('resize', handleResize);
    };
    document.head.appendChild(script);
  }, []);

  // Visual reaction to page change
  useEffect(() => {
    if (!cameraRef.current || !coreRef.current || !warpRef.current) return;
    const gsap = (window as any).gsap;

    // Cinematic Warp Effect
    const timeline = gsap.timeline();
    timeline.to(cameraRef.current.position, { z: 20, duration: 0.3, ease: "power2.in" });
    timeline.to(cameraRef.current.position, { z: 40, duration: 0.6, ease: "expo.out" });
    
    // Core color morph
    const colors = [0xFFD700, 0x00FFFF, 0x00FF7F, 0xBD00FF];
    const targetColor = colors[pageIndex % colors.length] || 0x6366f1;
    gsap.to(coreRef.current.material.color, { r: ((targetColor >> 16) & 0xFF) / 255, g: ((targetColor >> 8) & 0xFF) / 255, b: (targetColor & 0xFF) / 255, duration: 1 });
    
    // Camera rig movement
    gsap.to(cameraRef.current.position, {
      x: Math.sin(pageIndex) * 10,
      y: Math.cos(pageIndex) * 5,
      duration: 1.5,
      ease: "power3.inOut"
    });
  }, [pageIndex]);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 bg-black" />;
};

export default NexusScene;
