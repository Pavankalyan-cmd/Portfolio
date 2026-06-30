import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeCanvas() {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene & Background setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 18;
    camera.position.y = 2;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group to hold all assets
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 4. Subtle Wireframe Architecture Node Grid
    const gridGeometry = new THREE.PlaneGeometry(30, 30, 15, 15);
    const gridMaterial = new THREE.MeshBasicMaterial({
      color: 0x6366f1, // Indigo
      wireframe: true,
      transparent: true,
      opacity: 0.05,
    });
    const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial);
    gridMesh.rotation.x = -Math.PI / 2;
    gridMesh.position.y = -6;
    worldGroup.add(gridMesh);

    // 5. Distributed Network Graph (Floating system nodes)
    const nodeCount = 30;
    const nodes = [];
    const nodeGeometry = new THREE.SphereGeometry(0.12, 16, 16);
    const nodeMaterial = new THREE.MeshBasicMaterial({
      color: 0x0070f3, // Vercel Blue
      transparent: true,
      opacity: 0.8
    });

    for (let i = 0; i < nodeCount; i++) {
      const mesh = new THREE.Mesh(nodeGeometry, nodeMaterial);
      mesh.position.set(
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 8 + 2,
        (Math.random() - 0.5) * 12
      );
      mesh.userData = {
        speedX: (Math.random() - 0.5) * 0.008,
        speedY: (Math.random() - 0.5) * 0.005,
        speedZ: (Math.random() - 0.5) * 0.008,
        originalY: mesh.position.y,
        phase: Math.random() * Math.PI * 2
      };
      worldGroup.add(mesh);
      nodes.push(mesh);
    }

    // 6. Draw connection lines between nearest nodes (API streams)
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.12
    });
    
    let lineSegments;
    const updateConnections = () => {
      if (lineSegments) {
        worldGroup.remove(lineSegments);
        lineSegments.geometry.dispose();
      }

      const points = [];
      // Connect nodes that are close to each other
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dist = nodes[i].position.distanceTo(nodes[j].position);
          if (dist < 5.5) {
            points.push(nodes[i].position.clone());
            points.push(nodes[j].position.clone());
          }
        }
      }

      if (points.length > 0) {
        const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
        lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
        worldGroup.add(lineSegments);
      }
    };

    // 7. Flowing Data Particles
    const particleCount = 150;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      // Scatter in space
      particlePositions[i * 3] = (Math.random() - 0.5) * 18;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 10 + 2;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      
      particleSpeeds[i] = 0.015 + Math.random() * 0.025;
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    
    const canvas = document.createElement("canvas");
    canvas.width = 8;
    canvas.height = 8;
    const ctx = canvas.getContext("2d");
    const radGrad = ctx.createRadialGradient(4, 4, 0, 4, 4, 4);
    radGrad.addColorStop(0, "rgba(255, 255, 255, 1)");
    radGrad.addColorStop(0.3, "rgba(99, 102, 241, 0.8)");
    radGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = radGrad;
    ctx.fillRect(0, 0, 8, 8);
    
    const pTexture = new THREE.CanvasTexture(canvas);
    
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.14,
      map: pTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    const dataStream = new THREE.Points(particleGeometry, particleMaterial);
    worldGroup.add(dataStream);

    // 8. Abstract central rotating wireframe geometry (Central System Core)
    const coreGeo = new THREE.IcosahedronGeometry(2.2, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.08
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(0, 2, 0);
    worldGroup.add(coreMesh);

    // Mouse movement handler
    const handleMouseMove = (event) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.targetX = x * 1.5;
      mouseRef.current.targetY = y * 1.5;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation loop
    let animFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Slow drift nodes
      nodes.forEach(node => {
        node.position.x += node.userData.speedX;
        node.position.y = node.userData.originalY + Math.sin(elapsedTime * 0.5 + node.userData.phase) * 0.4;
        node.position.z += node.userData.speedZ;

        // boundary checks
        if (Math.abs(node.position.x) > 8) node.userData.speedX *= -1;
        if (Math.abs(node.position.z) > 6) node.userData.speedZ *= -1;
      });

      // Update nearest connections lines
      updateConnections();

      // Flowing data stream particles
      const positions = dataStream.geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 2] += particleSpeeds[i]; // move along z
        
        // boundary reset
        if (positions[i * 3 + 2] > 6) {
          positions[i * 3] = (Math.random() - 0.5) * 18;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 10 + 2;
          positions[i * 3 + 2] = -8;
        }
      }
      dataStream.geometry.attributes.position.needsUpdate = true;

      // Slow rotations of core elements
      coreMesh.rotation.y = elapsedTime * 0.05;
      coreMesh.rotation.x = elapsedTime * 0.02;
      gridMesh.rotation.z = elapsedTime * 0.01;

      // Parallax camera sway
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      worldGroup.rotation.y = mouse.x * 0.1;
      worldGroup.rotation.x = -mouse.y * 0.08;

      camera.position.x = mouse.x * 0.8;
      camera.position.y = 2 + mouse.y * 0.6;
      camera.lookAt(0, 2, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      gridGeometry.dispose();
      gridMaterial.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0, zIndex: -1, pointerEvents: "none" }} />;
}
export { ThreeCanvas };
