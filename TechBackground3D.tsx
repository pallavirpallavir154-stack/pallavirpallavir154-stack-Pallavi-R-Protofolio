import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const TechBackground3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06080d, 0.025);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 22;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x0f172a, 1.5);
    scene.add(ambientLight);

    const emeraldLight = new THREE.PointLight(0x10b981, 3, 50);
    emeraldLight.position.set(10, 10, 10);
    scene.add(emeraldLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 2, 50);
    cyanLight.position.set(-10, -10, 10);
    scene.add(cyanLight);

    // Floating Geometric Glass Shapes Group
    const shapesGroup = new THREE.Group();
    scene.add(shapesGroup);

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.1,
      roughness: 0.2,
      transmission: 0.9,
      thickness: 1.2,
      transparent: true,
      opacity: 0.7,
      wireframe: false
    });

    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });

    // Create 8 floating geometric objects
    const geometries = [
      new THREE.IcosahedronGeometry(2, 0),
      new THREE.OctahedronGeometry(1.8, 0),
      new THREE.TetrahedronGeometry(2.2, 0),
      new THREE.TorusGeometry(2, 0.4, 16, 32),
      new THREE.DodecahedronGeometry(1.5, 0)
    ];

    const meshes: { mesh: THREE.Group; rx: number; ry: number; speed: number }[] = [];

    for (let i = 0; i < 8; i++) {
      const g = geometries[i % geometries.length];
      const subGroup = new THREE.Group();

      const mainMesh = new THREE.Mesh(g, glassMaterial);
      const wireMesh = new THREE.Mesh(g, wireframeMaterial);
      wireMesh.scale.setScalar(1.02);

      subGroup.add(mainMesh);
      subGroup.add(wireMesh);

      // Random position
      subGroup.position.set(
        (Math.random() - 0.5) * 28,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15 - 5
      );

      shapesGroup.add(subGroup);

      meshes.push({
        mesh: subGroup,
        rx: (Math.random() - 0.5) * 0.015,
        ry: (Math.random() - 0.5) * 0.015,
        speed: Math.random() * 0.002 + 0.001
      });
    }

    // Neural Network Connected Nodes Particle System
    const particleCount = 60;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 35;
      positions[i + 1] = (Math.random() - 0.5) * 25;
      positions[i + 2] = (Math.random() - 0.5) * 20;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      color: 0x10b981,
      size: 0.35,
      transparent: true,
      opacity: 0.8
    });

    const particleSystem = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particleSystem);

    // Dynamic Neural Network Lines
    const linesMaterial = new THREE.LineBasicMaterial({
      color: 0x059669,
      transparent: true,
      opacity: 0.15
    });

    const linesGeometry = new THREE.BufferGeometry();
    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(linesMesh);

    // Mouse Parallax Interaction
    let targetX = 0;
    let targetY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      width = containerRef.current.clientWidth;
      height = containerRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const time = clock.getElapsedTime();

      // Smooth camera movement based on mouse
      targetX += (mouseX * 2 - targetX) * 0.03;
      targetY += (mouseY * 2 - targetY) * 0.03;

      camera.position.x = targetX * 1.5;
      camera.position.y = targetY * 1.5;
      camera.lookAt(scene.position);

      // Rotate floating shapes
      meshes.forEach(({ mesh, rx, ry, speed }) => {
        mesh.rotation.x += rx;
        mesh.rotation.y += ry;
        mesh.position.y += Math.sin(time + mesh.position.x) * speed;
      });

      // Update particle network lines
      const posArr = particlesGeometry.attributes.position.array as Float32Array;
      const linePositions: number[] = [];

      for (let i = 0; i < particleCount; i++) {
        const x1 = posArr[i * 3];
        const y1 = posArr[i * 3 + 1];
        const z1 = posArr[i * 3 + 2];

        for (let j = i + 1; j < particleCount; j++) {
          const x2 = posArr[j * 3];
          const y2 = posArr[j * 3 + 1];
          const z2 = posArr[j * 3 + 2];

          const dist = Math.hypot(x1 - x2, y1 - y2, z1 - z2);
          if (dist < 8) {
            linePositions.push(x1, y1, z1, x2, y2, z2);
          }
        }
      }

      linesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-slate-950"
    />
  );
};
