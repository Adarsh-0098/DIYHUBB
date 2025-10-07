'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeCanvas = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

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
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x4ff7942, 2.5);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // 3D Objects (Furniture placeholders)
    const furnitureGroup = new THREE.Group();
    const chair = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1.5, 1),
      new THREE.MeshStandardMaterial({ color: 0xf5f5dc, roughness: 0.5, metalness: 0.1 })
    );
    chair.position.set(-3, 0, 0);
    furnitureGroup.add(chair);

    const table = new THREE.Mesh(
      new THREE.CylinderGeometry(1.5, 1.5, 0.2, 32),
      new THREE.MeshStandardMaterial({ color: 0xf5f5dc, roughness: 0.4, metalness: 0.1 })
    );
    table.position.set(3, -1, 0);
    furnitureGroup.add(table);

    const shelf = new THREE.Mesh(
      new THREE.BoxGeometry(2, 0.1, 0.8),
      new THREE.MeshStandardMaterial({ color: 0xf5f5dc, roughness: 0.6, metalness: 0.1 })
    );
    shelf.position.set(0, 2, -1);
    furnitureGroup.add(shelf);
    
    scene.add(furnitureGroup);

    // Leaf particles
    const leafCount = 300;
    const vertices = [];
    for (let i = 0; i < leafCount; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 20;
      vertices.push(x, y, z);
    }
    const leafGeometry = new THREE.BufferGeometry();
    leafGeometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    const leafMaterial = new THREE.PointsMaterial({
      color: 0x4f7942,
      size: 0.08,
      sizeAttenuation: true,
      alphaTest: 0.5,
      transparent: true,
    });
    const leaves = new THREE.Points(leafGeometry, leafMaterial);
    scene.add(leaves);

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
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Animate furniture
      chair.rotation.y += 0.005;
      chair.rotation.x += 0.003;
      table.rotation.y -= 0.004;
      shelf.rotation.z += 0.006;
      shelf.rotation.y += 0.002;
      
      // Animate leaves
      leaves.rotation.y = elapsedTime * 0.05;

      // Parallax effect
      camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.05;
      camera.position.y += (mouse.y * 0.5 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      currentMount.removeChild(renderer.domElement);
      
      // Dispose geometries and materials
      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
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

  return <div ref={mountRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

export default ThreeCanvas;
