import React, { Suspense, useState, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, ContactShadows, RoundedBox } from '@react-three/drei';
import { useInView } from 'framer-motion';

const Speaker = ({ position, rotation, label, height = 2 }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox 
        args={[0.4, height, 0.5]} 
        radius={0.05} 
        smoothness={4} 
        castShadow 
        receiveShadow 
        position={[0, height / 2, 0]}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
      >
        <meshStandardMaterial color={hovered ? "#ffd700" : "#D4AF37"} roughness={0.3} metalness={0.8} />
      </RoundedBox>
      
      {hovered && (
        <Html position={[0, height + 0.5, 0]} center className="pointer-events-none z-50">
          <div className="bg-brand-black/90 backdrop-blur-md border border-brand-gold text-white text-sm px-3 py-1.5 rounded-lg whitespace-nowrap shadow-2xl">
            <span className="text-brand-gold mr-2 font-bold">●</span> {label}
          </div>
        </Html>
      )}
    </group>
  );
};

const CeilingSpeaker = ({ position, label }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position}>
      <mesh 
        castShadow 
        receiveShadow
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
      >
        <cylinderGeometry args={[0.25, 0.25, 0.1, 32]} />
        <meshStandardMaterial color={hovered ? "#ffd700" : "#D4AF37"} roughness={0.3} metalness={0.8} />
      </mesh>
      
      {hovered && (
        <Html position={[0, 0.5, 0]} center className="pointer-events-none z-50">
          <div className="bg-brand-black/90 backdrop-blur-md border border-brand-gold text-white text-sm px-3 py-1.5 rounded-lg whitespace-nowrap shadow-2xl">
            <span className="text-brand-gold mr-2 font-bold">↓</span> {label}
          </div>
        </Html>
      )}
    </group>
  );
};

// Live animated canvas texture - acts as a demo reel on the screen
const DemoScreenTexture = ({ playing }) => {
  const materialRef = useRef();
  const canvasRef = useRef(null);
  const textureRef = useRef(null);
  const timeRef = useRef(0);

  // Create canvas and texture once on mount
  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 440;
    canvasRef.current = canvas;

    // Draw initial black frame
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, 800, 440);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    textureRef.current = tex;

    // Attach to material
    if (materialRef.current) {
      materialRef.current.map = tex;
      materialRef.current.needsUpdate = true;
    }
  }, []);

  useFrame((_, delta) => {
    if (!canvasRef.current || !textureRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    if (!playing) {
      // Black screen with subtle ACOUST branding
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, w, h);
      ctx.font = '600 28px sans-serif';
      ctx.fillStyle = 'rgba(212, 175, 55, 0.4)';
      ctx.textAlign = 'center';
      ctx.fillText('ACOUST.', w / 2, h / 2);
      ctx.font = '14px sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.fillText('Press Play to Start Demo', w / 2, h / 2 + 30);
    } else {
      timeRef.current += delta;
      const t = timeRef.current;

      // Dark cinematic background
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, w, h);

      // Animated sound wave visualization
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(212, 175, 55, ${0.15 + i * 0.08})`;
        ctx.lineWidth = 2;
        const phaseOffset = i * 0.5;
        const amplitude = 30 + i * 15;

        for (let x = 0; x <= w; x += 3) {
          const nx = x / w;
          const envelope = Math.pow(Math.sin(nx * Math.PI), 0.7);
          const y = h / 2 + Math.sin(nx * 6 + t * 2 + phaseOffset) * amplitude * envelope
                    + Math.sin(nx * 3 - t * 1.2) * (amplitude * 0.5) * envelope;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Equalizer bars
      const barCount = 32;
      const barWidth = (w * 0.6) / barCount;
      const startX = w * 0.2;
      for (let i = 0; i < barCount; i++) {
        const barHeight = (Math.sin(t * 3 + i * 0.4) * 0.5 + 0.5) * 100 + 10;
        ctx.fillStyle = `hsla(${40 + (i / barCount) * 20}, 80%, 55%, 0.7)`;
        ctx.fillRect(startX + i * (barWidth + 2), h - 60 - barHeight, barWidth, barHeight);
      }

      // Branding
      ctx.font = '600 36px sans-serif';
      ctx.fillStyle = '#D4AF37';
      ctx.textAlign = 'center';
      ctx.fillText('ACOUST.', w / 2, 60);

      ctx.font = '300 16px sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.fillText('Sound Engineered to Perfection', w / 2, 90);

      ctx.font = '600 14px sans-serif';
      ctx.fillStyle = 'rgba(212, 175, 55, 0.8)';
      ctx.fillText('DOLBY ATMOS 7.1.4', w / 2, h - 30);
    }

    // Mark texture for GPU upload
    textureRef.current.needsUpdate = true;
    if (materialRef.current) {
      materialRef.current.map = textureRef.current;
    }
  });

  return <meshBasicMaterial ref={materialRef} color="#ffffff" toneMapped={false} />;
};

const TVScreen = ({ experienceStarted }) => {
  const [centerHovered, setCenterHovered] = useState(false);

  return (
    <group position={[0, 2.5, -5]}>
      {/* TV Frame */}
      <RoundedBox args={[8.2, 4.6, 0.1]} radius={0.05} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color="#222" roughness={0.5} metalness={0.5} />
      </RoundedBox>
      
      {/* Animated Screen */}
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[8, 4.4]} />
        <DemoScreenTexture playing={experienceStarted} />
      </mesh>

      {/* Center Speaker */}
      <RoundedBox 
        args={[2, 0.4, 0.4]} 
        radius={0.05} 
        smoothness={4} 
        position={[0, -2.6, 0.2]}
        castShadow
        onPointerOver={(e) => { e.stopPropagation(); setCenterHovered(true); }}
        onPointerOut={(e) => { e.stopPropagation(); setCenterHovered(false); }}
      >
        <meshStandardMaterial color={centerHovered ? "#ffd700" : "#D4AF37"} roughness={0.3} metalness={0.8} />
      </RoundedBox>
      
      {centerHovered && (
        <Html position={[0, -3.2, 0.2]} center className="pointer-events-none z-50">
          <div className="bg-brand-black/90 backdrop-blur-md border border-brand-gold text-white text-sm px-3 py-1.5 rounded-lg whitespace-nowrap shadow-2xl">
            <span className="text-brand-gold mr-2 font-bold">●</span> Center Channel
          </div>
        </Html>
      )}
    </group>
  );
};

const Recliner = ({ position }) => (
  <group position={position}>
    <RoundedBox args={[0.8, 0.4, 0.9]} radius={0.1} smoothness={4} castShadow receiveShadow position={[0, 0, 0]}>
      <meshStandardMaterial color="#f5f5f5" roughness={0.8} />
    </RoundedBox>
    <RoundedBox args={[0.8, 1, 0.2]} radius={0.1} smoothness={4} castShadow receiveShadow position={[0, 0.5, 0.4]}>
      <meshStandardMaterial color="#f5f5f5" roughness={0.8} />
    </RoundedBox>
    <RoundedBox args={[0.15, 0.5, 0.9]} radius={0.05} smoothness={4} castShadow receiveShadow position={[-0.45, 0.4, 0]}>
      <meshStandardMaterial color="#e5e5e5" roughness={0.9} />
    </RoundedBox>
    <RoundedBox args={[0.15, 0.5, 0.9]} radius={0.05} smoothness={4} castShadow receiveShadow position={[0.45, 0.4, 0]}>
      <meshStandardMaterial color="#e5e5e5" roughness={0.9} />
    </RoundedBox>
  </group>
);

const HomeTheatreScene = ({ experienceStarted }) => {
  const rows = 3;
  const cols = 5;
  const seats = [];
  const platforms = [];

  for (let r = 0; r < rows; r++) {
    const yOffset = r * 0.4;
    const zPos = r * 1.5;

    if (r > 0) {
      platforms.push(
        <mesh key={`plat-${r}`} position={[0, yOffset / 2 - 0.2, zPos + 0.2]} receiveShadow>
          <boxGeometry args={[6.5, yOffset, 1.8]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.9} />
        </mesh>
      );
    }

    for (let c = 0; c < cols; c++) {
      const xPos = (c - Math.floor(cols / 2)) * 1.1;
      seats.push(
        <Recliner key={`seat-${r}-${c}`} position={[xPos, yOffset + 0.2, zPos]} />
      );
    }
  }

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[0, 10, -2]} intensity={1.5} castShadow />
      <spotLight position={[0, 8, 2]} intensity={1.2} angle={0.8} penumbra={1} castShadow />

      <group position={[0, -1.5, 0]}>
        <TVScreen experienceStarted={experienceStarted} />
        {platforms}
        {seats}

        <Speaker position={[-4.5, 0, -4]} label="Front Left" height={2.5} />
        <Speaker position={[4.5, 0, -4]} label="Front Right" height={2.5} />
        <Speaker position={[-4.5, 0.4, 1.5]} rotation={[0, Math.PI / 3, 0]} label="Surround Left" height={2} />
        <Speaker position={[4.5, 0.4, 1.5]} rotation={[0, -Math.PI / 3, 0]} label="Surround Right" height={2} />
        <Speaker position={[-3.5, 0.8, 4.5]} rotation={[0, Math.PI / 6, 0]} label="Rear Left" height={2} />
        <Speaker position={[3.5, 0.8, 4.5]} rotation={[0, -Math.PI / 6, 0]} label="Rear Right" height={2} />

        <CeilingSpeaker position={[-2.5, 4, -1]} label="Atmos Front Left" />
        <CeilingSpeaker position={[2.5, 4, -1]} label="Atmos Front Right" />
        <CeilingSpeaker position={[-2.5, 4, 3]} label="Atmos Rear Left" />
        <CeilingSpeaker position={[2.5, 4, 3]} label="Atmos Rear Right" />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[16, 16]} />
          <meshStandardMaterial color="#222" roughness={0.9} />
        </mesh>
      </group>

      <ContactShadows position={[0, -1.49, 0]} opacity={0.4} scale={20} blur={2} far={6} />
      <OrbitControls autoRotate autoRotateSpeed={0.5} enableZoom={true} maxPolarAngle={Math.PI / 2} minPolarAngle={0} maxDistance={15} minDistance={5} />
    </>
  );
};

// Syncs the Web Audio API listener position with the Three.js camera each frame
const CameraAudioSync = ({ audioCtxRef }) => {
  useFrame(({ camera }) => {
    if (!audioCtxRef.current) return;
    const listener = audioCtxRef.current.listener;
    const p = camera.position;
    const d = camera.getWorldDirection(new THREE.Vector3());

    if (listener.positionX) {
      listener.positionX.setValueAtTime(p.x, audioCtxRef.current.currentTime);
      listener.positionY.setValueAtTime(p.y, audioCtxRef.current.currentTime);
      listener.positionZ.setValueAtTime(p.z, audioCtxRef.current.currentTime);
      listener.forwardX.setValueAtTime(d.x, audioCtxRef.current.currentTime);
      listener.forwardY.setValueAtTime(d.y, audioCtxRef.current.currentTime);
      listener.forwardZ.setValueAtTime(d.z, audioCtxRef.current.currentTime);
      listener.upX.setValueAtTime(0, audioCtxRef.current.currentTime);
      listener.upY.setValueAtTime(1, audioCtxRef.current.currentTime);
      listener.upZ.setValueAtTime(0, audioCtxRef.current.currentTime);
    } else {
      listener.setPosition(p.x, p.y, p.z);
      listener.setOrientation(d.x, d.y, d.z, 0, 1, 0);
    }
  });
  return null;
};

const HomeTheatre3D = () => {
  const [experienceStarted, setExperienceStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const pannerRef = useRef(null);
  const sourceRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.1 });

  // Pause/resume audio when scrolling in/out of view
  useEffect(() => {
    if (!audioRef.current || !experienceStarted) return;
    if (inView && !isPaused) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [experienceStarted, inView, isPaused]);

  const handlePlay = () => {
    // Create Web Audio API spatial context on first click
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    audioCtxRef.current = ctx;

    const audio = audioRef.current;
    const source = ctx.createMediaElementSource(audio);
    sourceRef.current = source;

    // Create a PannerNode positioned at the screen (front center)
    const panner = ctx.createPanner();
    panner.panningModel = 'HRTF'; // Head-Related Transfer Function for realistic 3D
    panner.distanceModel = 'inverse';
    panner.refDistance = 1;
    panner.maxDistance = 50;
    panner.rolloffFactor = 1;
    panner.coneInnerAngle = 360;
    panner.coneOuterAngle = 360;
    panner.coneOuterGain = 0;
    // Position at the screen location in 3D space (front center, matching TVScreen position)
    panner.setPosition(0, 1, -5);
    pannerRef.current = panner;

    source.connect(panner);
    panner.connect(ctx.destination);

    audio.play().catch(() => {});
    setExperienceStarted(true);
  };

  const togglePause = () => {
    if (!audioRef.current) return;
    if (isPaused) {
      audioRef.current.play().catch(() => {});
      if (audioCtxRef.current?.state === 'suspended') {
        audioCtxRef.current.resume();
      }
    } else {
      audioRef.current.pause();
    }
    setIsPaused(!isPaused);
  };

  return (
    <section ref={sectionRef} className="py-24 bg-brand-dark/50 relative border-t border-brand-gray/30 overflow-hidden">
      {/* Audio element (not connected to speakers directly - routed through Web Audio API panner) */}
      <audio 
        ref={audioRef} 
        src="https://raw.githubusercontent.com/mrdoob/three.js/master/examples/sounds/358232_j_s_song.ogg" 
        loop 
        preload="auto"
        crossOrigin="anonymous"
      />

      <div className="container mx-auto px-6 md:px-12 mb-12">
        <div className="text-center">
          <p className="text-sm text-brand-gold uppercase tracking-widest mb-4">Precision Engineering</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white">7.1.4 Dolby Atmos Layout</h2>
        </div>
      </div>
      
      <div className="w-full h-[600px] relative cursor-grab active:cursor-grabbing bg-brand-black">
        {/* Play / Pause controls */}
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3">
          {experienceStarted && (
            <button 
              onClick={togglePause}
              className="w-12 h-12 bg-brand-black/80 backdrop-blur-md border border-brand-gold/50 text-brand-gold rounded-full hover:bg-brand-gold hover:text-brand-black transition-all flex items-center justify-center shadow-lg"
            >
              <span className="text-lg">{isPaused ? '▶' : '⏸'}</span>
            </button>
          )}
          {!experienceStarted && (
            <button 
              onClick={handlePlay}
              className="px-6 py-3 bg-brand-gold text-brand-black font-bold uppercase tracking-wider rounded-full hover:bg-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center gap-2"
            >
              <span className="text-lg">▶</span> Play Demo
            </button>
          )}
        </div>
        
        <Canvas camera={{ position: [0, 2, 8], fov: 45 }} shadows>
          <HomeTheatreScene experienceStarted={experienceStarted} />
          {experienceStarted && <CameraAudioSync audioCtxRef={audioCtxRef} />}
        </Canvas>
      </div>
      <div className="text-center mt-6">
        <p className="text-gray-500 text-sm">🎧 Wear headphones • Drag to rotate for spatial audio • Hover over speakers</p>
      </div>
    </section>
  );
};

export default HomeTheatre3D;
