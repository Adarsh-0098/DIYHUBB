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
    camera.position.z = 4;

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
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xccffdd, 2);
    directionalLight.position.set(2, 5, 3);
    scene.add(directionalLight);

    // Terrarium Group
    const terrariumGroup = new THREE.Group();
    scene.add(terrariumGroup);

    // Glass Terrarium
    const glassGeometry = new THREE.IcosahedronGeometry(2, 4);
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      roughness: 0.1,
      transmission: 1.0,
      thickness: 0.5,
      ior: 1.5,
      reflectivity: 0.5,
    });
    const glassSphere = new THREE.Mesh(glassGeometry, glassMaterial);
    terrariumGroup.add(glassSphere);
    
    // Inside the terrarium
    const floorGeometry = new THREE.CylinderGeometry(1.4, 1.4, 0.1, 32);
    const floorMaterial = new THREE.MeshStandardMaterial({ color: 0x6b4f3a, roughness: 0.8 });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.position.y = -1;
    terrariumGroup.add(floor);

    // Miniature furniture (simple shapes)
    const tableGeometry = new THREE.BoxGeometry(0.5, 0.05, 0.3);
    const tableMaterial = new THREE.MeshStandardMaterial({ color: 0x8B4513 });
    const table = new THREE.Mesh(tableGeometry, tableMaterial);
    table.position.set(0.2, -0.95, 0.2);
    terrariumGroup.add(table);

    const chairGeometry = new THREE.BoxGeometry(0.2, 0.4, 0.2);
    const chairMaterial = new THREE.MeshStandardMaterial({ color: 0xA0522D });
    const chair = new THREE.Mesh(chairGeometry, chairMaterial);
    chair.position.set(-0.2, -0.78, -0.3);
    terrariumGroup.add(chair);

    // Miniature plants (cones and spheres)
    const plant1Pot = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.15, 8), new THREE.MeshStandardMaterial({ color: 0xd2b48c }));
    plant1Pot.position.set(0.8, -0.9, 0.5);
    const plant1Leaves = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.3, 8), new THREE.MeshStandardMaterial({ color: 0x228B22 }));
    plant1Leaves.position.set(0.8, -0.75, 0.5);
    terrariumGroup.add(plant1Pot, plant1Leaves);
    
    const plant2Pot = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.12, 8), new THREE.MeshStandardMaterial({ color: 0xd2b48c }));
    plant2Pot.position.set(-0.7, -0.9, 0.3);
    const plant2Ball = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), new THREE.MeshStandardMaterial({ color: 0x556B2F }));
    plant2Ball.position.set(-0.7, -0.7, 0.3);
    terrariumGroup.add(plant2Pot, plant2Ball);

    // Floating Dust Particles
    const dustCount = 300;
    const dustGeometry = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);

    for (let i = 0; i < dustCount; i++) {
        dustPositions[i*3 + 0] = (Math.random() - 0.5) * 10;
        dustPositions[i*3 + 1] = (Math.random() - 0.5) * 10;
        dustPositions[i*3 + 2] = (Math.random() - 0.5) * 10;
    }
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({
        size: 0.015,
        color: 0xffffff,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending
    });
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dust);

    // Mouse tracking
    const mouse = new THREE.Vector2();
    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Scroll tracking
    let scrollY = 0;
    lenis.on('scroll', (e: { scroll: number }) => {
        scrollY = e.scroll;
    });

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

      // Terrarium animation
      terrariumGroup.rotation.y = elapsedTime * 0.1 - scrollY * 0.0005;
      terrariumGroup.rotation.x = elapsedTime * 0.05 + scrollY * 0.0002;
      camera.position.z = 4 - scrollY * 0.001;

      // Dust animation
      const dustPos = dust.geometry.attributes.position.array as Float32Array;
      for(let i=0; i<dustCount; i++) {
        dustPos[i*3 + 1] += 0.002;
        if(dustPos[i*3 + 1] > 5) dustPos[i*3 + 1] = -5;
      }
      dust.geometry.attributes.position.needsUpdate = true;
      dust.rotation.y = elapsedTime * 0.02;

      // Parallax effect
      const parallaxX = mouse.x * 0.2;
      const parallaxY = -mouse.y * 0.2;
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
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      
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
