"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei";
import gsap from "gsap";
import { useEffect, useRef } from "react";

export default function Hero3D() {
  const textRef = useRef(null);

  useEffect(() => {
    // GSAP Text Animation
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" }
    );
  },[]);

  return (
    <div className="relative h-screen w-full flex items-center justify-center pt-20">
      {/* 3D Canvas in the Background */}
      <div className="absolute inset-0 z-0 opacity-80">
        <Canvas>
          <ambientLight intensity={0.5} />
          <directionalLight position={[2, 5, 2]} color="#FF3125" intensity={2} />
          <Sphere visible args={[1, 100, 200]} scale={2.5}>
            <MeshDistortMaterial
              color="#19132F"
              attach="material"
              distort={0.6}
              speed={2}
              roughness={0.2}
            />
          </Sphere>
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
        </Canvas>
      </div>

      {/* Hero Content over 3D */}
      <div ref={textRef} className="z-10 text-center px-4 pointer-events-none">
        <h2 className="text-2xl md:text-3xl text-gray-300 mb-2 font-light">Hi, I am</h2>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight drop-shadow-2xl">
          ROMANA IDRESS <span className="text-[#FF3125]">EKFA</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-medium mb-8">
          Full Stack Laravel Developer
        </p>
        <div className="flex gap-4 justify-center pointer-events-auto">
          <a href="#projects" className="bg-[#FF3125] text-white px-8 py-3 rounded-full font-bold shadow-[0_0_20px_rgba(255,49,37,0.6)] hover:bg-white hover:text-[#FF3125] transition-all">
            View Projects
          </a>
          <a href="/resume.pdf" className="border border-[#FF3125] text-[#FF3125] px-8 py-3 rounded-full font-bold hover:bg-[#FF3125] hover:text-white transition-all">
            Download CV
          </a>
        </div>
      </div>
    </div>
  );
}