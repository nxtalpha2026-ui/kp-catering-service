'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, RotateCw, Flame, CheckCircle, Utensils } from 'lucide-react';

interface ThreeClocheExperienceProps {
  onOpenBookingModal: (service?: string) => void;
}

export const ThreeClocheExperience: React.FC<ThreeClocheExperienceProps> = ({ onOpenBookingModal }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLidOpen, setIsLidOpen] = useState(false);
  const [activeCourse, setActiveCourse] = useState<'muhurtham' | 'reception' | 'chettinad' | 'desserts'>('muhurtham');

  const lidGroupRef = useRef<THREE.Group | null>(null);
  const steamSystemRef = useRef<THREE.Points | null>(null);
  const foodPlateRef = useRef<THREE.Group | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const isMobile = width < 640;
    const targetZ = width < 380 ? 12.8 : width < 480 ? 11.5 : width < 768 ? 10.0 : 8.5;
    const targetY = isMobile ? 4.5 : 3.8;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, targetY, targetZ);
    camera.lookAt(0, 0.4, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambient);

    const mainSpot = new THREE.SpotLight(0xfffaed, 3.5, 30, Math.PI / 4, 0.35);
    mainSpot.position.set(4, 10, 7);
    mainSpot.castShadow = true;
    scene.add(mainSpot);

    const rimLight = new THREE.DirectionalLight(0x10b981, 2.0);
    rimLight.position.set(-6, 4, -4);
    scene.add(rimLight);

    const warmUnderlight = new THREE.PointLight(0x60a5fa, 2.2, 8);
    warmUnderlight.position.set(0, 0.6, 0);
    scene.add(warmUnderlight);

    // Royal Blue Platter Materials
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.95,
      roughness: 0.18,
    });

    const brassRim = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      metalness: 0.85,
      roughness: 0.3,
    });

    const platterRoot = new THREE.Group();
    scene.add(platterRoot);

    // 1. Serving Tray / Platter Base
    const basePlateGeo = new THREE.CylinderGeometry(3.2, 2.9, 0.22, 64);
    const basePlateMesh = new THREE.Mesh(basePlateGeo, goldMaterial);
    basePlateMesh.position.y = 0;
    basePlateMesh.receiveShadow = true;
    platterRoot.add(basePlateMesh);

    // Outer decorative lip
    const torusLip = new THREE.TorusGeometry(3.18, 0.08, 16, 64);
    torusLip.rotateX(Math.PI / 2);
    const torusMesh = new THREE.Mesh(torusLip, brassRim);
    torusMesh.position.y = 0.12;
    platterRoot.add(torusMesh);

    // Banana Leaf Liner (Sacred Fresh Green)
    const leafGeo = new THREE.CylinderGeometry(2.75, 2.75, 0.02, 48);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x228b22,
      roughness: 0.55,
      metalness: 0.1,
    });
    const leafMesh = new THREE.Mesh(leafGeo, leafMat);
    leafMesh.position.y = 0.13;
    platterRoot.add(leafMesh);

    // 2. Food Group inside Cloche
    const foodGroup = new THREE.Group();
    foodPlateRef.current = foodGroup;
    platterRoot.add(foodGroup);

    // Sweets: Golden Gulab Jamuns
    const jamunMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.35, metalness: 0.2 });
    const sweetCupMat = new THREE.MeshStandardMaterial({ color: 0xfffbf5, roughness: 0.7 });

    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.25, 0.25, 16), sweetCupMat);
      cup.position.set(Math.cos(angle) * 1.5, 0.25, Math.sin(angle) * 1.5);
      foodGroup.add(cup);

      const jamun = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 20), jamunMat);
      jamun.position.set(Math.cos(angle) * 1.5, 0.45, Math.sin(angle) * 1.5);
      jamun.castShadow = true;
      foodGroup.add(jamun);
    }

    // Central Festive Saffron Rice Mound
    const riceMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.85, metalness: 0.05 });
    const riceMound = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.1, 0.55, 32), riceMat);
    riceMound.position.set(0, 0.35, 0);
    riceMound.castShadow = true;
    foodGroup.add(riceMound);

    // 3. Cloche Dome Lid Group
    const clocheLidGroup = new THREE.Group();
    lidGroupRef.current = clocheLidGroup;
    platterRoot.add(clocheLidGroup);

    const domeGeo = new THREE.SphereGeometry(2.7, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.48);
    const domeMesh = new THREE.Mesh(domeGeo, goldMaterial);
    domeMesh.castShadow = true;
    domeMesh.position.y = 0.15;
    clocheLidGroup.add(domeMesh);

    // Handle Top
    const handleBase = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 0.2, 16), brassRim);
    handleBase.position.y = 2.8;
    clocheLidGroup.add(handleBase);

    const handleRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.07, 16, 32), goldMaterial);
    handleRing.position.y = 3.05;
    clocheLidGroup.add(handleRing);

    // 4. Steam Particle System
    const steamCount = 65;
    const steamGeo = new THREE.BufferGeometry();
    const steamPositions = new Float32Array(steamCount * 3);
    for (let i = 0; i < steamCount; i++) {
      steamPositions[i * 3] = (Math.random() - 0.5) * 1.5;
      steamPositions[i * 3 + 1] = 0.5 + Math.random() * 2.5;
      steamPositions[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
    }
    steamGeo.setAttribute('position', new THREE.BufferAttribute(steamPositions, 3));

    const steamMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.28,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    const steamPoints = new THREE.Points(steamGeo, steamMat);
    steamSystemRef.current = steamPoints;
    platterRoot.add(steamPoints);

    // Mouse & Touch 360 Rotation
    let isDragging = false;
    let prevMouseX = 0;
    let autoRotateSpeed = 0.003;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      platterRoot.rotation.y += deltaX * 0.008;
      prevMouseX = e.clientX;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        prevMouseX = e.touches[0].clientX;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length === 0) return;
      const deltaX = e.touches[0].clientX - prevMouseX;
      platterRoot.rotation.y += deltaX * 0.008;
      prevMouseX = e.touches[0].clientX;
    };

    const onTouchEnd = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    dom.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    let currentLidY = 0;
    let targetLidY = 0;
    let targetLidRotX = 0;
    let currentLidRotX = 0;
    let frameId: number;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      if (!isDragging) {
        platterRoot.rotation.y += autoRotateSpeed;
      }

      if (lidGroupRef.current) {
        currentLidY += (targetLidY - currentLidY) * 0.08;
        currentLidRotX += (targetLidRotX - currentLidRotX) * 0.08;
        lidGroupRef.current.position.y = currentLidY;
        lidGroupRef.current.rotation.x = currentLidRotX;
      }

      if (steamSystemRef.current && steamMat) {
        if (targetLidY > 1) {
          steamMat.opacity = Math.min(0.6, steamMat.opacity + 0.03);
          const pos = steamGeo.attributes.position.array as Float32Array;
          for (let i = 0; i < steamCount; i++) {
            pos[i * 3 + 1] += 0.015;
            pos[i * 3] += (Math.random() - 0.5) * 0.005;
            if (pos[i * 3 + 1] > 3.5) {
              pos[i * 3 + 1] = 0.5;
              pos[i * 3] = (Math.random() - 0.5) * 1.5;
              pos[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
            }
          }
          steamGeo.attributes.position.needsUpdate = true;
        } else {
          steamMat.opacity = Math.max(0, steamMat.opacity - 0.04);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      if (w === 0 || h === 0) return;

      const isMob = w < 640;
      const tZ = w < 380 ? 12.8 : w < 480 ? 11.5 : w < 768 ? 10.0 : 8.5;
      const tY = isMob ? 4.5 : 3.8;

      cameraRef.current.aspect = w / h;
      cameraRef.current.position.set(0, tY, tZ);
      cameraRef.current.lookAt(0, 0.4, 0);
      cameraRef.current.updateProjectionMatrix();

      rendererRef.current.setSize(w, h);
      rendererRef.current.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    (container as any)._updateLid = (open: boolean) => {
      targetLidY = open ? 2.6 : 0;
      targetLidRotX = open ? -0.2 : 0;
    };

    return () => {
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      dom.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      cancelAnimationFrame(frameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    if (containerRef.current && (containerRef.current as any)._updateLid) {
      (containerRef.current as any)._updateLid(isLidOpen);
    }
  }, [isLidOpen]);

  const courseDetails = {
    muhurtham: {
      title: 'Auspicious Wedding Muhurtham Lunch',
      items: [
        'Medu Vada with Ghee Pongal & 3 Chutneys',
        '24+ Item Traditional Banana Leaf Service',
        'Puducherry Drumstick Sambar & Pepper Rasam',
        'Semiya Paal Payasam & Hot Gulab Jamun',
      ],
      highlight: 'Served on fresh hand-selected plantain leaves with pure ghee and brass service.',
    },
    reception: {
      title: 'Grand Evening Reception & Live Counters',
      items: [
        'Live Fluffy Appam & Stew Counter',
        'Madurai Kari & Ghee Roast Dosai Counter',
        'Paneer Tikka & Street-Style Chaats',
        'Tender Coconut Elaneer Payasam & Filter Coffee',
      ],
      highlight: 'Uniformed chefs flipping steaming hot treats right before your honored guests.',
    },
    chettinad: {
      title: 'Authentic Non-Vegetarian Feast',
      items: [
        'Seeraga Samba Mutton Dum Biryani',
        'Puducherry Bay Crab Masala & Prawn Fry',
        'Chettinad Pepper Chicken Sukka',
        'Nattu Kozhi Rasam & Parotta Kurma',
      ],
      highlight: 'Prepared in a completely separate, pristine non-veg kitchen with daily fresh catch.',
    },
    desserts: {
      title: 'Royal Artisanal Confectionery Spread',
      items: [
        'Pure Desi Ghee Badam & Kasi Halwa',
        'Melt-in-Mouth Mysore Pak & Angoori Jamun',
        'Saffron Dry-Fruit Rasmalai',
        'Kumbakonam Degree Filter Coffee',
      ],
      highlight: 'Crafted with premium California almonds, Kashmiri saffron, and organic jaggery.',
    },
  };

  return (
    <section id="culinary-3d" className="relative py-24 bg-gradient-to-b from-white via-emerald-50/30 to-white border-y border-emerald-900/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-8">
            <div className="flex items-center space-x-2.5 text-emerald-700 text-sm font-sans uppercase tracking-wide mb-3 font-bold">
              <Sparkles className="w-4 h-4" />
              <span>Interactive Catering Menu Showcase</span>
            </div>
            <h2 className="font-sans text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
              Explore Our Traditional <br />
              <span className="text-emerald-700">
                Catering Menu Courses
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed mb-4">
              Drag to rotate the platter 360° and click Open Catering Platter to view our popular South Indian feast selections.
            </p>
            <div className="inline-flex items-center space-x-2 text-xs text-emerald-800 bg-emerald-100/80 border border-emerald-400/40 px-3.5 py-1.5 rounded-full font-bold">
              <RotateCw className="w-3.5 h-3.5 animate-spin-slow text-emerald-700" />
              <span>3D Feast Platter</span>
            </div>
          </div>
        </div>

        {/* 3D Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* 3D Canvas Box */}
          <div className="lg:col-span-7 relative flex flex-col items-center w-full max-w-full">
            <div
              ref={containerRef}
              className="w-full h-[300px] sm:h-[420px] lg:h-[480px] rounded-2xl sm:rounded-3xl cursor-grab active:cursor-grabbing relative overflow-hidden bg-gradient-to-b from-emerald-950/5 to-emerald-900/10 border border-emerald-600/20 shadow-inner"
              title="Drag horizontally to rotate platter"
            />

            {/* Action Controls */}
            <div className="relative sm:absolute sm:bottom-4 mt-4 sm:mt-0 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 z-30 w-full px-2">
              <button
                type="button"
                onClick={() => setIsLidOpen(!isLidOpen)}
                className={`flex items-center space-x-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-sans text-xs sm:text-sm font-bold transition-all duration-300 shadow-lg ${
                  isLidOpen
                    ? 'bg-slate-900 border border-blue-400 text-blue-300'
                    : 'bg-emerald-700 hover:bg-emerald-600 text-white border border-blue-300/40'
                }`}
              >
                <Flame className={`w-4 h-4 ${isLidOpen ? 'text-blue-400' : 'text-white'}`} />
                <span>{isLidOpen ? 'Close Platter' : 'Open Catering Platter'}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenBookingModal('Wedding Catering')}
                className="flex items-center space-x-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full font-sans text-xs sm:text-sm bg-white hover:bg-emerald-50 border border-emerald-600/30 text-slate-900 transition-colors shadow-sm font-bold"
              >
                <Utensils className="w-4 h-4 text-emerald-700" />
                <span>Request Menu Tasting</span>
              </button>
            </div>
          </div>

          {/* Interactive Course Narrative Pane */}
          <div className="lg:col-span-5 space-y-6 bg-white border border-emerald-600/25 rounded-3xl p-6 sm:p-8 shadow-xl">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 pb-4 border-b border-emerald-900/10">
              {[
                { id: 'muhurtham', label: 'Wedding Feast' },
                { id: 'reception', label: 'Reception Buffet' },
                { id: 'chettinad', label: 'Non-Veg Specials' },
                { id: 'desserts', label: 'Traditional Sweets' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveCourse(tab.id as any);
                    if (!isLidOpen) setIsLidOpen(true);
                  }}
                  className={`text-xs sm:text-sm px-3.5 py-1.5 rounded-full transition-all font-sans font-semibold ${
                    activeCourse === tab.id
                      ? 'bg-emerald-700 text-white shadow-sm'
                      : 'text-slate-700 hover:text-emerald-800 hover:bg-emerald-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Course Content */}
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wide text-emerald-700 font-sans font-bold">
                  KR Catering Menu Selection
                </span>
                <h3 className="font-sans text-2xl sm:text-3xl font-bold text-slate-900">
                  {courseDetails[activeCourse].title}
                </h3>
              </div>

              <p className="text-sm text-slate-700 font-normal border-l-2 border-emerald-600 pl-3">
                {courseDetails[activeCourse].highlight}
              </p>

              <div className="space-y-2.5 pt-2">
                {courseDetails[activeCourse].items.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-sm text-slate-900 font-medium">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-5 border-t border-emerald-900/10 flex items-center justify-between">
                <div>
                  <span className="block text-xs text-slate-600 font-sans font-medium">
                    Catering Capacity
                  </span>
                  <span className="text-sm font-bold text-emerald-800">50 to 5,000+ Guests</span>
                </div>
                <button
                  onClick={() => onOpenBookingModal(courseDetails[activeCourse].title)}
                  className="text-sm font-sans font-bold text-emerald-700 hover:text-emerald-900 underline underline-offset-4"
                >
                  Book This Menu →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
