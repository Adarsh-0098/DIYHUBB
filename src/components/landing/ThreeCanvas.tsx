'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import Lenis from '@studio-freight/lenis';

const ThreeCanvas = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Lenis smooth scroll
    const lenis = new Lenis({
        lerp: 0.1,
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearAlpha(0);
    currentMount.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0x66ff99, 50, 100);
    pointLight.position.set(0, 0, 2);
    scene.add(pointLight);

    // Particle Trails / Energy Ribbons
    const particleCount = 2000;
    const particlesGeometry = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 20;
      velocities[i] = (Math.random() - 0.5) * 0.02;
    }
    posArray.forEach((_, i) => {
        if(i % 3 === 1) posArray[i] = Math.random() * 20 - 10;
    })


    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.025,
      color: 0x22c55e, // emerald green
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.8,
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    // Mouse tracking for parallax
    const mouse = new THREE.Vector2();
    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    const clock = new THREE.Clock();
    const animate = (time: number) => {
      const elapsedTime = clock.getElapsedTime();
      lenis.raf(time);

      const positions = particlesMesh.geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        
        // Move particles upward
        positions[i3 + 1] += 0.01 + Math.sin(elapsedTime + i) * 0.005;

        // Add some horizontal drift
        positions[i3] += Math.sin(elapsedTime * 0.5 + i) * 0.002;
        positions[i3+2] += Math.cos(elapsedTime * 0.5 + i) * 0.002;
        

        // Reset particles that go off-screen
        if (positions[i3 + 1] > 10) {
          positions[i3 + 1] = -10;
          positions[i3] = (Math.random() - 0.5) * 15;
          positions[i3+2] = (Math.random() - 0.5) * 10 - 5;
        }
      }
      
      particlesMesh.geometry.attributes.position.needsUpdate = true;

      // Parallax effect
      const parallaxX = mouse.x * 0.5;
      const parallaxY = -mouse.y * 0.5;
      camera.position.x += (parallaxX - camera.position.x) * 0.05;
      camera.position.y += (parallaxY - camera.position.y) * 0.05;
      
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);

    // Cleanup
    return () => {
      lenis.destroy();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      currentMount.removeChild(renderer.domElement);
      
      // Dispose geometries and materials
      scene.traverse(object => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
    };
  }, []);

  return <div ref={mountRef} className="fixed top-0 left-0 w-full h-full -z-10 bg-gradient-to-b from-background via-primary/20 to-background" />;
};

export default ThreeCanvas;
