
import React, { useRef, useEffect } from 'react';

interface NexusSceneProps {
  pageIndex: number; 
  subIndex: number;
}

const NexusScene: React.FC<NexusSceneProps> = ({ pageIndex, subIndex }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<{
    camera: any,
    scene: any,
    renderer: any,
    objects: Record<string, any>
  } | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => {
      const THREE = (window as any).THREE;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      const renderer = new THREE.WebGLRenderer({ 
        canvas: canvasRef.current!, 
        alpha: true, 
        antialias: true 
      });
      renderer.setPixelRatio(window.devicePixelRatio);
      renderer.setSize(window.innerWidth, window.innerHeight);

      // --- HYPER DIMENSIONAL OBJECTS ---
      
      // 1. Nebula Stars
      const starGeo = new THREE.BufferGeometry();
      const stars = 8000;
      const starPos = new Float32Array(stars * 3);
      for(let i=0; i<stars*3; i++) starPos[i] = (Math.random() - 0.5) * 200;
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      const starMat = new THREE.PointsMaterial({ size: 0.05, color: 0x4f46e5, transparent: true, opacity: 0.8 });
      const starPoints = new THREE.Points(starGeo, starMat);
      scene.add(starPoints);

      // 2. The Core Monolith
      const coreGeo = new THREE.OctahedronGeometry(6, 2);
      const coreMat = new THREE.MeshPhongMaterial({ 
        color: 0x6366f1, 
        wireframe: true, 
        transparent: true, 
        opacity: 0.2,
        emissive: 0x4338ca
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      scene.add(core);

      // 3. Floating Data Rings
      const ringGroup = new THREE.Group();
      for(let i=1; i<=3; i++) {
        const ringGeo = new THREE.TorusGeometry(8 * i, 0.05, 16, 100);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.1 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2;
        ringGroup.add(ring);
      }
      scene.add(ringGroup);

      // 4. Test Specific Geometries
      const helix = new THREE.Group();
      for(let i=0; i<60; i++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.5), new THREE.MeshBasicMaterial({ color: 0xFFD700, transparent: true, opacity: 0.6 }));
        p.position.y = (i - 30) * 0.4;
        p.position.x = Math.sin(i * 0.4) * 5;
        p.position.z = Math.cos(i * 0.4) * 5;
        helix.add(p);
      }
      helix.visible = false;
      scene.add(helix);

      // Lighting
      const pLight = new THREE.PointLight(0xffffff, 1);
      pLight.position.set(10, 10, 10);
      scene.add(pLight);
      scene.add(new THREE.AmbientLight(0x404040));

      camera.position.z = 40;
      engineRef.current = { camera, scene, renderer, objects: { starPoints, core, ringGroup, helix } };

      const animate = () => {
        requestAnimationFrame(animate);
        
        starPoints.rotation.y += 0.0002;
        core.rotation.y += 0.003;
        core.rotation.z += 0.001;
        
        ringGroup.children.forEach((r: any, i: number) => {
          r.rotation.z += 0.001 * (i + 1);
          r.rotation.x += 0.0005 * i;
        });

        helix.rotation.y += 0.01;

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

  // Update logic on index changes
  useEffect(() => {
    if (!engineRef.current) return;
    const { camera, objects } = engineRef.current;
    const gsap = (window as any).gsap;

    // Home Phase
    if (pageIndex === -1) {
      gsap.to(camera.position, { x: 0, y: 0, z: 40, duration: 2, ease: "power3.inOut" });
      gsap.to(objects.core.scale, { x: 1, y: 1, z: 1, duration: 1.5 });
      objects.helix.visible = false;
    } else {
      // Test Transition
      gsap.to(camera.position, { 
        x: (subIndex * 15) - 20, 
        y: Math.sin(subIndex) * 5, 
        z: 30 - (subIndex * 5), 
        duration: 1.5, 
        ease: "expo.out" 
      });
      gsap.to(objects.core.scale, { x: 0.2, y: 0.2, z: 0.2, duration: 1 });
      objects.helix.visible = true;
      const helixColor = [0xFFD700, 0x00FFFF, 0x00FF7F][pageIndex] || 0xFFFFFF;
      objects.helix.children.forEach((c: any) => c.material.color.setHex(helixColor));
    }
  }, [pageIndex, subIndex]);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 bg-[#010409]" />;
};

export default NexusScene;
