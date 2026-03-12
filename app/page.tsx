"use client";

import { Box, Environment, Float, Octahedron } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useMemo, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const RoyalScene = () => {
  const waveGroupRef = useRef<any>(null);
  const torusRef = useRef<any>(null);
  const torusRef2 = useRef<any>(null);
  const particleGroupRef = useRef<any>(null);

  const waveBoxes = useMemo(() => {
    const boxes = [];
    for (let x = -14; x <= 14; x += 1.8) {
      for (let z = -8; z <= 8; z += 1.8) {
        boxes.push({ x, z });
      }
    }
    return boxes;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (waveGroupRef.current) {
      waveGroupRef.current.children.forEach((box: any, i: number) => {
        const x = waveBoxes[i]?.x ?? 0;
        const z = waveBoxes[i]?.z ?? 0;
        box.position.y =
          Math.sin(x * 0.35 + t * 0.9) * Math.cos(z * 0.35 + t * 0.7) * 1.2 - 7;
        box.rotation.x = t * 0.2;
        box.rotation.y = t * 0.2;
        box.scale.setScalar(0.7 + Math.sin(x * 0.5 + t) * 0.3);
      });
      waveGroupRef.current.position.y = -window.scrollY * 0.002;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.12;
      torusRef.current.rotation.z = t * 0.09;
      torusRef.current.position.y = Math.sin(t * 0.5) * 0.4 + 1;
    }
    if (torusRef2.current) {
      torusRef2.current.rotation.x = -t * 0.08;
      torusRef2.current.rotation.y = t * 0.15;
      torusRef2.current.position.y = Math.cos(t * 0.4) * 0.3 - 1.5;
    }
    if (particleGroupRef.current) {
      particleGroupRef.current.rotation.y = t * 0.05;
    }
  });

  const particles = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 20; i++) {
      pts.push({
        x: (Math.random() - 0.5) * 20,
        y: (Math.random() - 0.5) * 12,
        z: (Math.random() - 0.5) * 8,
        scale: Math.random() * 0.15 + 0.05,
      });
    }
    return pts;
  }, []);

  return (
    <>
      {/* Floating Octahedrons */}
      {[
        { x: -5.5, y: 2.5, z: -2, scale: 1.5, colorIdx: 0 },
        { x: 6.5, y: -1.5, z: 1, scale: 1.0, colorIdx: 1 },
        { x: -4, y: -3.5, z: 2.5, scale: 0.7, colorIdx: 0 },
        { x: 5.5, y: 4.5, z: -3, scale: 1.8, colorIdx: 1 },
        { x: 0.5, y: 3.5, z: -4, scale: 0.6, colorIdx: 0 },
        { x: -8, y: 0, z: -1, scale: 0.5, colorIdx: 1 },
        { x: 8, y: 1, z: 2, scale: 0.4, colorIdx: 0 },
      ].map((pos, i) => (
        <Float key={i} speed={1.2 + i * 0.2} rotationIntensity={1.8} floatIntensity={2.5}>
          <Octahedron args={[pos.scale, 0]} position={[pos.x, pos.y, pos.z]}>
            <meshPhysicalMaterial
              color={pos.colorIdx === 0 ? "#D4A843" : "#C8102E"}
              metalness={1}
              roughness={0.03}
              clearcoat={1}
              clearcoatRoughness={0.05}
              emissive={pos.colorIdx === 0 ? "#D4A843" : "#C8102E"}
              emissiveIntensity={0.3}
              envMapIntensity={1.5}
            />
          </Octahedron>
        </Float>
      ))}

      {/* Main Torus Ring */}
      <Float speed={0.7} rotationIntensity={0.8} floatIntensity={1}>
        <mesh ref={torusRef} position={[3, 1, -3]}>
          <torusGeometry args={[2.2, 0.06, 16, 120]} />
          <meshPhysicalMaterial
            color="#D4A843"
            metalness={1}
            roughness={0.0}
            clearcoat={1}
            emissive="#D4A843"
            emissiveIntensity={0.25}
          />
        </mesh>
      </Float>

      {/* Secondary Torus */}
      <Float speed={0.5} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh ref={torusRef2} position={[-4, -1.5, -2]}>
          <torusGeometry args={[1.4, 0.04, 16, 80]} />
          <meshPhysicalMaterial
            color="#C8102E"
            metalness={1}
            roughness={0.0}
            clearcoat={1}
            emissive="#C8102E"
            emissiveIntensity={0.2}
          />
        </mesh>
      </Float>

      {/* Tiny particles */}
      <group ref={particleGroupRef}>
        {particles.map((p, i) => (
          <Float key={i} speed={2 + i * 0.1} rotationIntensity={3} floatIntensity={3}>
            <mesh position={[p.x, p.y, p.z]}>
              <octahedronGeometry args={[p.scale, 0]} />
              <meshPhysicalMaterial
                color={i % 2 === 0 ? "#D4A843" : "#C8102E"}
                metalness={1}
                roughness={0.0}
                emissive={i % 2 === 0 ? "#D4A843" : "#C8102E"}
                emissiveIntensity={0.5}
              />
            </mesh>
          </Float>
        ))}
      </group>

      {/* Wave grid */}
      <group ref={waveGroupRef}>
        {waveBoxes.map((pos, i) => (
          <Box key={i} args={[0.28, 0.28, 0.28]} position={[pos.x, -7, pos.z]}>
            <meshPhysicalMaterial
              color={i % 3 === 0 ? "#C8102E" : i % 3 === 1 ? "#D4A843" : "#8B4513"}
              metalness={0.95}
              roughness={0.05}
              opacity={0.55}
              transparent
              emissive={i % 3 === 0 ? "#C8102E" : "#8B6914"}
              emissiveIntensity={0.15}
            />
          </Box>
        ))}
      </group>
    </>
  );
};

const skills = [
  { name: "Laravel", level: 95, icon: "⚡" },
  { name: "PHP", level: 92, icon: "◈" },
  { name: "Next.js", level: 85, icon: "▲" },
  { name: "React", level: 88, icon: "⚛" },
  { name: "MySQL", level: 90, icon: "⬡" },
  { name: "ERPNext", level: 80, icon: "◉" },
  { name: "Docker", level: 75, icon: "⬟" },
  { name: "Three.js", level: 70, icon: "◬" },
  { name: "TailwindCSS", level: 95, icon: "✦" },
  { name: "REST APIs", level: 93, icon: "⟳" },
];

const stats = [
  { number: "50+", label: "Enterprise Apps" },
  { number: "3+", label: "Years Mastery" },
  { number: "20+", label: "Happy Clients" },
  { number: "99%", label: "Success Rate" },
];

const projects = [
  {
    id: 1,
    name: "TROUBLESHOOT",
    cat: "Laravel Marketplace",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800",
    year: "2024",
    link: "https://troubleshoot.com.bd",
    desc: "Enterprise marketplace platform with advanced vendor management, multi-payment gateway, and real-time order tracking.",
    tech: ["Laravel", "MySQL", "Vue.js"],
  },
  {
    id: 2,
    name: "PICKARRO BD",
    cat: "E-Commerce Platform",
    img: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800",
    year: "2024",
    link: "https://pickarro.com.bd",
    desc: "Full-featured B2C e-commerce with AI recommendations, dynamic pricing, and seamless checkout flow.",
    tech: ["Laravel", "React", "Redis"],
  },
  {
    id: 3,
    name: "ALFURQAAN",
    cat: "LMS Academy",
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800",
    year: "2023",
    link: "https://alfurqaan.com",
    desc: "Islamic learning management system with live classes, quran recitation tracking, and student progress analytics.",
    tech: ["Laravel", "MySQL", "WebRTC"],
  },
  {
    id: 4,
    name: "METRO EXPRESS",
    cat: "Logistics ERP",
    img: "https://images.unsplash.com/photo-1586528116311-ad8ed7c80a0e?q=80&w=800",
    year: "2023",
    link: "https://metroexpress.com.bd",
    desc: "End-to-end logistics ERP with route optimization, fleet management, and real-time parcel tracking.",
    tech: ["Laravel", "ERPNext", "Maps API"],
  },
  {
    id: 5,
    name: "URBAN MART",
    cat: "Next.js Store",
    img: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=800",
    year: "2024",
    link: "https://urbanmart.com.bd",
    desc: "Modern grocery platform with subscription boxes, geo-based delivery zones, and live inventory sync.",
    tech: ["Next.js", "Laravel API", "Stripe"],
  },
  {
    id: 6,
    name: "PRIME LUCID",
    cat: "Mobile-First Store",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800",
    year: "2025",
    link: "https://primelucid.com",
    desc: "Fashion-forward mobile-first ecommerce with AR product preview and instant delivery tracking.",
    tech: ["Next.js", "Tailwind", "REST API"],
  },
  {
    id: 7,
    name: "SCHOOL JALAN",
    cat: "School Management",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800",
    year: "2023",
    link: "https://schooljalan.com",
    desc: "Comprehensive school ERP with attendance, grade books, parent portal, and SMS notification system.",
    tech: ["Laravel", "MySQL", "SMS API"],
  },
  {
    id: 8,
    name: "SURMA TECH",
    cat: "IT Services Portal",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800",
    year: "2024",
    link: "https://surmatech.com",
    desc: "Digital agency portal with service showcase, project timeline tracker, and client collaboration tools.",
    tech: ["Laravel", "React", "Docker"],
  },
  {
    id: 9,
    name: "HR SYSTEM",
    cat: "SaaS / ERP",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800",
    year: "2025",
    link: "https://hrsystem.com.bd",
    desc: "Full HR SaaS with payroll automation, leave management, performance reviews, and compliance reporting.",
    tech: ["Laravel", "ERPNext", "n8n"],
  },
  {
    id: 10,
    name: "AQUARIUM IOT",
    cat: "Machine Learning",
    img: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800",
    year: "2025",
    link: "https://aquariumiot.com",
    desc: "IoT-powered aquarium monitoring with ML-based water quality prediction and automated alerts.",
    tech: ["Python", "Laravel", "IoT"],
  },
  {
    id: 11,
    name: "DIGI BAZAAR",
    cat: "Digital Marketplace",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800",
    year: "2024",
    link: "https://digibazaar.com.bd",
    desc: "Digital products marketplace with license management, instant download, and affiliate commission system.",
    tech: ["Laravel", "React", "PayPal"],
  },
  {
    id: 12,
    name: "MEDICA PLUS",
    cat: "Healthcare Platform",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800",
    year: "2025",
    link: "https://medicaplus.com.bd",
    desc: "Telemedicine platform with video consultation, prescription management, and pharmacy integration.",
    tech: ["Laravel", "WebRTC", "MySQL"],
  },
];

export default function InteractivePortfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const projectScrollRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState<number | null>(null);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const autoScrollRef = useRef<any>(null);

  const reviews = [
    {
      name: "John Doe",
      company: "Cyber Home & Agency",
      country: "🇺🇸 USA",
      rating: 5,
      text: "Romana's expertise in Laravel is unmatched. She delivered our enterprise app ahead of schedule with flawless architecture and exceptional UI.",
    },
    {
      name: "Abdullah Al Zubair",
      company: "Unique Business Systems",
      country: "🇧🇩 BD",
      rating: 5,
      text: "A phenomenal Full Stack Developer. Her ability to blend complex backend logic with stunning 3D frontends is truly brilliant.",
    },
    {
      name: "Jewel Rana",
      company: "Greeno Soft",
      country: "🇬🇧 UK",
      rating: 5,
      text: "Highly recommend Ekfa for any critical API and ERPNext integrations. Clean code, great problem-solving, and superb delivery.",
    },
  ];

  // Auto scroll projects
  useEffect(() => {
    const el = projectScrollRef.current;
    if (!el) return;
    let pos = 0;
    const speed = 0.6;
    const animate = () => {
      pos += speed;
      if (pos >= el.scrollWidth / 2) pos = 0;
      el.scrollLeft = pos;
      autoScrollRef.current = requestAnimationFrame(animate);
    };
    autoScrollRef.current = requestAnimationFrame(animate);
    const pause = () => cancelAnimationFrame(autoScrollRef.current);
    const resume = () => { autoScrollRef.current = requestAnimationFrame(animate); };
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", resume);
    return () => {
      cancelAnimationFrame(autoScrollRef.current);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
    };
  }, []);

  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 300);

    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current)
        gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: 0.6, ease: "power2.out" });
      if (cursorDotRef.current)
        gsap.to(cursorDotRef.current, { x: e.clientX, y: e.clientY, duration: 0.1 });
    };
    window.addEventListener("mousemove", moveCursor);

    gsap.utils.toArray(".reveal-up").forEach((elem: any) => {
      gsap.fromTo(elem, { y: 80, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.4, ease: "power4.out",
        scrollTrigger: { trigger: elem, start: "top 88%" },
      });
    });
    gsap.utils.toArray(".reveal-left").forEach((elem: any) => {
      gsap.fromTo(elem, { x: -100, opacity: 0 }, {
        x: 0, opacity: 1, duration: 1.4, ease: "power4.out",
        scrollTrigger: { trigger: elem, start: "top 88%" },
      });
    });
    gsap.utils.toArray(".reveal-right").forEach((elem: any) => {
      gsap.fromTo(elem, { x: 100, opacity: 0 }, {
        x: 0, opacity: 1, duration: 1.4, ease: "power4.out",
        scrollTrigger: { trigger: elem, start: "top 88%" },
      });
    });
    gsap.utils.toArray(".gold-line").forEach((elem: any) => {
      gsap.fromTo(elem, { scaleX: 0, transformOrigin: "left" }, {
        scaleX: 1, duration: 1.5, ease: "power4.out",
        scrollTrigger: { trigger: elem, start: "top 88%" },
      });
    });
    gsap.utils.toArray(".skill-bar-fill").forEach((elem: any) => {
      const width = elem.getAttribute("data-width");
      gsap.fromTo(elem, { width: "0%" }, {
        width: `${width}%`, duration: 2, ease: "power3.out",
        scrollTrigger: { trigger: elem, start: "top 90%" },
      });
    });
    gsap.utils.toArray(".counter-num").forEach((elem: any) => {
      const target = elem.getAttribute("data-target");
      const isPercent = target.includes("%");
      const isPlus = target.includes("+");
      const num = parseInt(target);
      const obj = { val: 0 };
      ScrollTrigger.create({
        trigger: elem, start: "top 85%", once: true,
        onEnter: () => {
          gsap.to(obj, {
            val: num, duration: 2.5, ease: "power2.out",
            onUpdate: () => {
              elem.textContent = Math.round(obj.val) + (isPlus ? "+" : isPercent ? "%" : "");
            },
          });
        },
      });
    });

    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  const navLinks = ["About", "Experience", "Skills", "Portfolio", "Reviews", "Contact"];

  return (
    <div
      ref={containerRef}
      style={{
        backgroundColor: "#080710",
        fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
        cursor: "none",
      }}
      className="relative text-white overflow-x-hidden selection:bg-[#C8102E] selection:text-white"
    >
      {/* CUSTOM CURSOR */}
      <div ref={cursorRef} className="fixed z-[999] pointer-events-none" style={{ transform: "translate(-50%, -50%)" }}>
        <div style={{ width: "52px", height: "52px", border: "1.5px solid #C8102E", borderRadius: "50%", opacity: 0.8 }} />
      </div>
      <div ref={cursorDotRef} className="fixed z-[999] pointer-events-none" style={{ transform: "translate(-50%, -50%)" }}>
        <div style={{ width: "6px", height: "6px", background: "#D4A843", borderRadius: "50%" }} />
      </div>

      {/* NOISE TEXTURE */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px",
        }}
      />

      {/* AMBIENT GLOW */}
      <div className="fixed inset-0 z-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 80% 60% at 15% 0%, rgba(200,16,46,0.09) 0%, transparent 55%), radial-gradient(ellipse 60% 50% at 85% 100%, rgba(212,168,67,0.07) 0%, transparent 55%), radial-gradient(ellipse 40% 40% at 50% 50%, rgba(200,16,46,0.03) 0%, transparent 60%)",
      }} />

      {/* GRID */}
      <div className="fixed inset-0 z-0 pointer-events-none" style={{
        backgroundImage: "linear-gradient(rgba(57,58,71,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(57,58,71,0.12) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />

      {/* 3D CANVAS */}
      <div className="fixed inset-0 z-0 pointer-events-none" style={{ opacity: 0.75 }}>
        <Canvas camera={{ position: [0, 0, 9], fov: 60 }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 10, 10]} intensity={1.8} color="#F0C96A" />
          <directionalLight position={[-10, -5, 5]} intensity={0.8} color="#C8102E" />
          <pointLight position={[0, 5, 5]} intensity={0.5} color="#D4A843" />
          <pointLight position={[0, -5, -5]} intensity={0.3} color="#C8102E" />
          <Environment preset="studio" />
          <RoyalScene />
        </Canvas>
      </div>

      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 px-6 md:px-16 py-5" style={{
        background: "linear-gradient(to bottom, rgba(8,7,16,0.98) 0%, transparent 100%)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(200,16,46,0.1)",
      }}>
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <div style={{ width: "50px", height: "50px", border: "1.5px solid #D4A843", borderRadius: "50%", padding: "2px" }}>
              <img src="https://i.ibb.co.com/9H1Gshjk/logo.png" alt="Ekfa"
                style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
              />
            </div>
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 700, letterSpacing: "0.35em", color: "#D4A843" }}>EKFA</div>
              <div style={{ fontSize: "10px", letterSpacing: "0.4em", color: "rgba(212,168,67,0.5)", fontFamily: "'Space Mono', monospace" }}>FULL STACK DEV</div>
            </div>
          </div>

          <nav className="hidden md:flex gap-10">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`}
                style={{ fontSize: "12px", letterSpacing: "0.25em", color: "rgba(248,244,238,0.55)", fontFamily: "'Space Mono', monospace", textTransform: "uppercase", transition: "color 0.3s", position: "relative" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C8102E")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(248,244,238,0.55)")}
              >{link}</a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a href="mailto:romanaidressekfa@gmail.com"
              style={{ background: "linear-gradient(135deg, #C8102E, #8B0020)", color: "#F8F4EE", padding: "13px 34px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", fontFamily: "'Space Mono', monospace", textTransform: "uppercase", boxShadow: "0 0 30px rgba(200,16,46,0.35)", transition: "all 0.3s", clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)" }}
              className="hidden md:block"
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 50px rgba(200,16,46,0.65)")}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 30px rgba(200,16,46,0.35)")}
            >Hire Me</a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden" style={{ color: "#C8102E", fontSize: "26px" }}>☰</button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full py-8 px-6 flex flex-col gap-6"
            style={{ background: "rgba(8,7,16,0.99)", backdropFilter: "blur(20px)", borderTop: "1px solid rgba(200,16,46,0.15)" }}>
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}
                style={{ fontSize: "16px", letterSpacing: "0.25em", color: "#F0C96A", fontFamily: "'Space Mono', monospace", textTransform: "uppercase" }}
              >{link}</a>
            ))}
          </div>
        )}
      </header>

      {/* FLOATING SOCIAL BAR */}
      <div className="fixed right-5 bottom-5 md:right-8 md:top-1/2 md:-translate-y-1/2 z-50 flex flex-row md:flex-col gap-3"
        style={{ background: "rgba(8,7,16,0.85)", backdropFilter: "blur(20px)", border: "1px solid rgba(200,16,46,0.15)", padding: "12px", clipPath: "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)" }}>
        {[
          { label: "W", href: "https://wa.me/8801307957682", title: "WhatsApp" },
          { label: "in", href: "https://www.linkedin.com/in/romanaidressekfa/", title: "LinkedIn" },
          { label: "GH", href: "https://github.com/RomanaIdressEkfa", title: "GitHub" },
          { label: "CV", href: "https://drive.google.com/file/d/1LyCD_JLAYmfqgcWDt1635ogjbQapj9Cm/view?usp=sharing", title: "Download CV", isAccent: true },
        ].map((item, i) => (
          <a key={i} href={item.href} target="_blank" title={item.title}
            style={{ width: "46px", height: "46px", border: `1px solid ${item.isAccent ? "#D4A843" : "rgba(200,16,46,0.25)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 800, color: item.isAccent ? "#D4A843" : "rgba(248,244,238,0.5)", fontFamily: "'Space Mono', monospace", transition: "all 0.3s", textDecoration: "none", background: item.isAccent ? "rgba(212,168,67,0.08)" : "transparent" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = item.isAccent ? "#D4A843" : "#C8102E"; e.currentTarget.style.color = "#080710"; e.currentTarget.style.borderColor = "transparent"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = item.isAccent ? "rgba(212,168,67,0.08)" : "transparent"; e.currentTarget.style.color = item.isAccent ? "#D4A843" : "rgba(248,244,238,0.5)"; e.currentTarget.style.borderColor = item.isAccent ? "#D4A843" : "rgba(200,16,46,0.25)"; }}
          >{item.label}</a>
        ))}
      </div>

      <main className="relative z-10 w-full">
        {/* ===== HERO ===== */}
        <section id="hero" className="min-h-screen w-full flex flex-col md:flex-row items-center justify-center md:justify-between px-6 md:px-20 lg:px-32 pt-28 md:pt-0" style={{ position: "relative", overflow: "hidden" }}>

          {/* BIG WATERMARK TEXT */}
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", fontSize: "clamp(120px, 28vw, 420px)", fontWeight: 900, color: "transparent", WebkitTextStroke: "1px rgba(57,58,71,0.14)", letterSpacing: "-0.05em", pointerEvents: "none", userSelect: "none", whiteSpace: "nowrap", fontFamily: "'Cormorant Garamond', serif", zIndex: 0, animation: "subtlePulse 8s ease-in-out infinite" }}>EKFA</div>

          {/* ANIMATED CORNER DECORATIONS */}
          <div style={{ position: "absolute", top: "80px", left: "20px", width: "120px", height: "120px", border: "1px solid rgba(212,168,67,0.15)", animation: "rotateSlow 20s linear infinite", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: "80px", right: "20px", width: "80px", height: "80px", border: "1px solid rgba(200,16,46,0.2)", animation: "rotateSlow 15s linear infinite reverse", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", pointerEvents: "none" }} />

          {/* SCANNING LINE */}
          <div style={{ position: "absolute", left: 0, right: 0, height: "1px", background: "linear-gradient(to right, transparent, rgba(200,16,46,0.4), transparent)", animation: "scanLine 6s ease-in-out infinite", pointerEvents: "none", zIndex: 1 }} />

          <div className="w-full md:w-3/5 z-20 text-center md:text-left">
            <div className={`flex items-center gap-4 mb-10 justify-center md:justify-start transition-all duration-1000 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "0.2s" }}>
              <div style={{ width: "60px", height: "2px", background: "linear-gradient(to right, #C8102E, transparent)" }} />
              <span style={{ fontSize: "13px", letterSpacing: "0.4em", color: "#C8102E", fontFamily: "'Space Mono', monospace", textTransform: "uppercase" }}>Full Stack Laravel Developer</span>
              <div style={{ width: "60px", height: "2px", background: "linear-gradient(to left, #C8102E, transparent)" }} />
            </div>

            <h1 className={`transition-all duration-1000 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: "0.4s", fontSize: "clamp(72px, 12vw, 160px)", fontWeight: 900, lineHeight: 0.9, letterSpacing: "-0.04em", fontFamily: "'Cormorant Garamond', serif" }}>
              Romana
              <br />
              <span style={{ color: "transparent", WebkitTextStroke: "1px rgba(248,244,238,0.25)", fontStyle: "italic" }}>Idress</span>
              <br />
              <span style={{ color: "#C8102E", textShadow: "0 0 80px rgba(200,16,46,0.5)" }}>Ekfa.</span>
            </h1>

            {/* DUAL ACCENT LINES */}
            <div className={`mt-6 transition-all duration-700 ${heroLoaded ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: "0.8s" }}>
              <div style={{ width: "140px", height: "3px", background: "linear-gradient(to right, #D4A843, #C8102E, transparent)", margin: "0 auto 6px", display: "block" }} />
              <div style={{ width: "90px", height: "1px", background: "linear-gradient(to right, #C8102E, transparent)", marginBottom: 0 }} />
            </div>

            <div className={`mt-10 max-w-lg mx-auto md:mx-0 transition-all duration-1000 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "0.9s", position: "relative", borderLeft: "2px solid #C8102E", paddingLeft: "28px" }}>
              <div style={{ position: "absolute", top: 0, left: "-1px", width: "2px", height: "50px", background: "#D4A843" }} />
              <p style={{ fontSize: "20px", lineHeight: 1.8, color: "rgba(248,244,238,0.65)", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: 400 }}>
                Crafting powerful backend systems and immersive 3D frontend experiences. Building enterprise-grade applications with precision and elegance.
              </p>
            </div>

            <div className={`mt-12 flex gap-5 justify-center md:justify-start flex-wrap transition-all duration-1000 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "1.1s" }}>
              <a href="#portfolio"
                style={{ background: "linear-gradient(135deg, #C8102E, #8B0020)", color: "#F8F4EE", padding: "18px 48px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.3em", fontFamily: "'Space Mono', monospace", textTransform: "uppercase", boxShadow: "0 0 50px rgba(200,16,46,0.45)", textDecoration: "none", clipPath: "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)", transition: "all 0.3s" }}
                onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 90px rgba(200,16,46,0.75)")}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 50px rgba(200,16,46,0.45)")}
              >View My Work</a>
              <a href="#contact"
                style={{ border: "1px solid rgba(212,168,67,0.5)", color: "#D4A843", padding: "18px 48px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.3em", fontFamily: "'Space Mono', monospace", textTransform: "uppercase", textDecoration: "none", transition: "all 0.3s", background: "rgba(212,168,67,0.04)" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(212,168,67,0.12)"; e.currentTarget.style.borderColor = "#D4A843"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(212,168,67,0.04)"; e.currentTarget.style.borderColor = "rgba(212,168,67,0.5)"; }}
              >Let's Talk</a>
            </div>

            {/* TECH BADGES */}
            <div className={`mt-10 flex gap-3 flex-wrap justify-center md:justify-start transition-all duration-1000 ${heroLoaded ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: "1.3s" }}>
              {["Laravel", "Next.js", "Three.js", "ERPNext"].map((t, i) => (
                <span key={i} style={{ fontSize: "11px", padding: "6px 16px", border: "1px solid rgba(57,58,71,0.5)", color: "rgba(248,244,238,0.4)", fontFamily: "'Space Mono', monospace", letterSpacing: "0.15em", animation: `floatBadge ${3 + i * 0.4}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}>{t}</span>
              ))}
            </div>
          </div>

          <div className={`reveal-right w-full md:w-2/5 mt-16 md:mt-0 flex justify-center transition-all duration-1200 ${heroLoaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"}`} style={{ transitionDelay: "0.6s", position: "relative" }}>
            <div style={{ position: "relative", width: "300px", height: "420px" }}>
              {/* Rotating rings */}
              <div style={{ position: "absolute", inset: "-28px", border: "1px solid rgba(200,16,46,0.2)", animation: "spin 22s linear infinite", clipPath: "polygon(20px 0%, 100% 0%, calc(100% - 20px) 100%, 0% 100%)" }} />
              <div style={{ position: "absolute", inset: "-56px", border: "1px solid rgba(212,168,67,0.1)", animation: "spin 32s linear infinite reverse", clipPath: "polygon(20px 0%, 100% 0%, calc(100% - 20px) 100%, 0% 100%)" }} />
              <div style={{ position: "absolute", inset: "-84px", border: "1px solid rgba(200,16,46,0.05)", animation: "spin 45s linear infinite", clipPath: "polygon(30px 0%, 100% 0%, calc(100% - 30px) 100%, 0% 100%)" }} />

              <div style={{ width: "100%", height: "100%", overflow: "hidden", border: "1px solid rgba(200,16,46,0.3)", boxShadow: "0 0 100px rgba(200,16,46,0.25), 0 0 50px rgba(212,168,67,0.12), inset 0 0 80px rgba(0,0,0,0.5)", background: "linear-gradient(to bottom, rgba(57,58,71,0.3), rgba(8,7,16,0.9))", backdropFilter: "blur(10px)" }}>
                <img src="/ekfa.png" alt="Romana Idress Ekfa"
                  style={{ position: "absolute", bottom: 0, width: "100%", objectFit: "contain", filter: "drop-shadow(0 0 40px rgba(200,16,46,0.35))" }}
                />
              </div>

              <div style={{ position: "absolute", bottom: "24px", right: "-28px", background: "rgba(8,7,16,0.97)", border: "1px solid rgba(212,168,67,0.45)", padding: "16px 22px", backdropFilter: "blur(20px)", boxShadow: "0 0 30px rgba(212,168,67,0.2)", clipPath: "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)" }}>
                <div style={{ fontSize: "32px", fontWeight: 900, color: "#D4A843", fontFamily: "'Cormorant Garamond', serif" }}>50+</div>
                <div style={{ fontSize: "9px", letterSpacing: "0.25em", color: "rgba(248,244,238,0.45)", fontFamily: "'Space Mono', monospace" }}>PROJECTS</div>
              </div>
              <div style={{ position: "absolute", top: "24px", left: "-28px", background: "rgba(200,16,46,0.97)", border: "1px solid rgba(200,16,46,0.6)", padding: "12px 18px", backdropFilter: "blur(20px)", clipPath: "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#F8F4EE", fontFamily: "'Space Mono', monospace", letterSpacing: "0.15em" }}>AVAILABLE</div>
              </div>
            </div>
          </div>

          {/* SCROLL INDICATOR */}
          <div style={{ position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", animation: "bounce 2s ease-in-out infinite" }}>
            <div style={{ fontSize: "9px", letterSpacing: "0.4em", color: "rgba(248,244,238,0.3)", fontFamily: "'Space Mono', monospace" }}>SCROLL</div>
            <div style={{ width: "1px", height: "50px", background: "linear-gradient(to bottom, rgba(200,16,46,0.6), transparent)" }} />
          </div>
        </section>

        {/* MARQUEE */}
        <div style={{ borderTop: "1px solid rgba(200,16,46,0.15)", borderBottom: "1px solid rgba(200,16,46,0.15)", padding: "22px 0", overflow: "hidden", background: "rgba(200,16,46,0.03)", position: "relative", zIndex: 10 }}>
          <div style={{ display: "flex", gap: "60px", animation: "marquee 30s linear infinite", whiteSpace: "nowrap" }}>
            {["Laravel", "Next.js", "React", "PHP", "MySQL", "ERPNext", "Docker", "Three.js", "TailwindCSS", "REST APIs", "Laravel", "Next.js", "React", "PHP", "MySQL", "ERPNext"].map((t, i) => (
              <span key={i} style={{ fontSize: "13px", letterSpacing: "0.35em", color: i % 3 === 0 ? "#C8102E" : i % 3 === 1 ? "#D4A843" : "rgba(248,244,238,0.3)", fontFamily: "'Space Mono', monospace", textTransform: "uppercase" }}>
                {t} <span style={{ color: "#393A47", marginLeft: "60px" }}>✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* ===== ABOUT ===== */}
        <section id="about" className="w-full py-28 md:py-44 px-6 md:px-20 lg:px-32" style={{ borderTop: "1px solid rgba(57,58,71,0.3)" }}>
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32 items-center">
              <div>
                <div className="reveal-left flex items-center gap-4 mb-8">
                  <span style={{ fontSize: "12px", letterSpacing: "0.4em", color: "#C8102E", fontFamily: "'Space Mono', monospace" }}>01 — ABOUT</span>
                  <div className="gold-line flex-1" style={{ height: "1px", background: "linear-gradient(to right, #D4A843, transparent)" }} />
                </div>
                <h2 className="reveal-left" style={{ fontSize: "clamp(48px, 6vw, 88px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: "28px", fontFamily: "'Cormorant Garamond', serif" }}>
                  Crafting Digital<br />
                  <span style={{ color: "#C8102E", fontStyle: "italic" }}>Excellence</span>
                  <span style={{ color: "#D4A843" }}>.</span>
                </h2>
                <p className="reveal-left" style={{ fontSize: "20px", lineHeight: 2, color: "rgba(248,244,238,0.65)", fontFamily: "'Cormorant Garamond', serif", marginBottom: "20px" }}>
                  I'm a passionate Full Stack Laravel Developer with a deep love for building systems that are not just functional — but beautiful. I specialize in enterprise web applications, ERP systems, and immersive 3D frontends.
                </p>
                <p className="reveal-left" style={{ fontSize: "18px", lineHeight: 2, color: "rgba(248,244,238,0.45)", fontFamily: "'Cormorant Garamond', serif" }}>
                  From complex API integrations to stunning Three.js experiences, I bring a rare combination of backend precision and frontend artistry to every project.
                </p>
                <div className="reveal-left mt-10 flex gap-3">
                  <a href="#portfolio" style={{ background: "transparent", border: "1px solid rgba(212,168,67,0.4)", color: "#D4A843", padding: "14px 34px", fontSize: "11px", letterSpacing: "0.3em", fontFamily: "'Space Mono', monospace", textTransform: "uppercase", textDecoration: "none", transition: "all 0.3s", clipPath: "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "#D4A843"; e.currentTarget.style.color = "#080710"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#D4A843"; }}
                  >All Projects →</a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="reveal-up"
                    style={{ background: i % 2 === 0 ? "rgba(200,16,46,0.05)" : "rgba(212,168,67,0.04)", border: `1px solid ${i % 2 === 0 ? "rgba(200,16,46,0.15)" : "rgba(212,168,67,0.15)"}`, padding: "36px 30px", transition: "all 0.4s", position: "relative", overflow: "hidden", clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = i % 2 === 0 ? "0 20px 60px rgba(200,16,46,0.15)" : "0 20px 60px rgba(212,168,67,0.1)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    <div className="counter-num" data-target={stat.number} style={{ fontSize: "62px", fontWeight: 900, color: i % 2 === 0 ? "#C8102E" : "#D4A843", fontFamily: "'Cormorant Garamond', serif", lineHeight: 1 }}>{stat.number}</div>
                    <div style={{ fontSize: "11px", letterSpacing: "0.2em", color: "rgba(248,244,238,0.35)", fontFamily: "'Space Mono', monospace", marginTop: "10px", textTransform: "uppercase" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== EXPERIENCE ===== */}
        <section id="experience" className="w-full py-28 md:py-44 px-6 md:px-20 lg:px-32" style={{ borderTop: "1px solid rgba(57,58,71,0.3)" }}>
          <div className="max-w-7xl mx-auto">
            <div className="reveal-up flex items-center gap-4 mb-6">
              <span style={{ fontSize: "12px", letterSpacing: "0.4em", color: "#C8102E", fontFamily: "'Space Mono', monospace" }}>02 — EXPERIENCE</span>
              <div className="gold-line flex-1" style={{ height: "1px", background: "linear-gradient(to right, #D4A843, transparent)" }} />
            </div>
            <h2 className="reveal-up" style={{ fontSize: "clamp(48px, 7vw, 110px)", fontWeight: 900, letterSpacing: "-0.04em", marginBottom: "72px", fontFamily: "'Cormorant Garamond', serif" }}>
              Work <span style={{ color: "#C8102E", fontStyle: "italic" }}>History</span><span style={{ color: "#D4A843" }}>.</span>
            </h2>

            <div style={{ borderLeft: "1px solid rgba(200,16,46,0.2)", paddingLeft: "48px", marginLeft: "8px" }} className="space-y-8">
              {[
                {
                  period: "Feb 2025 – Present",
                  role: "Full Stack Laravel Developer",
                  company: "Unique Business Systems Limited",
                  location: "🇧🇩 Dhaka, Bangladesh",
                  highlights: ["Lead the development department, coordinating cross-functional teams.", "Developed 50+ enterprise apps using MVC architecture and OOP.", "Customize ERPNext modules and implemented n8n workflow automation.", "Built complex RESTful APIs consumed by mobile and web clients."],
                  current: true,
                },
                {
                  period: "Mar 2023 – Present",
                  role: "Software Developer",
                  company: "Cyber Home & Agency",
                  location: "🇺🇸 USA (Remote)",
                  highlights: ["Analyze system requirements, workflows, and data structures.", "Write clean, maintainable code following OOP principles.", "Build and maintain full-stack applications using Laravel + React."],
                  current: false,
                },
              ].map((exp, i) => (
                <div key={i} className="reveal-up" style={{ position: "relative" }}>
                  <div style={{ position: "absolute", left: "-58px", top: "32px", width: "20px", height: "20px", background: exp.current ? "#C8102E" : "rgba(200,16,46,0.25)", border: `2px solid ${exp.current ? "#FF2442" : "rgba(200,16,46,0.2)"}`, boxShadow: exp.current ? "0 0 25px rgba(200,16,46,0.6)" : "none", transform: "rotate(45deg)" }} />
                  <div style={{ background: "rgba(57,58,71,0.08)", border: `1px solid ${exp.current ? "rgba(200,16,46,0.3)" : "rgba(57,58,71,0.3)"}`, padding: "44px 48px", transition: "all 0.4s", clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(57,58,71,0.15)"; e.currentTarget.style.transform = "translateX(10px)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(57,58,71,0.08)"; e.currentTarget.style.transform = "translateX(0)"; }}
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-5">
                      <span style={{ fontSize: "11px", letterSpacing: "0.25em", color: exp.current ? "#C8102E" : "rgba(200,16,46,0.4)", fontFamily: "'Space Mono', monospace", textTransform: "uppercase" }}>{exp.period}</span>
                      {exp.current && <span style={{ fontSize: "10px", letterSpacing: "0.2em", background: "rgba(200,16,46,0.15)", color: "#C8102E", padding: "5px 16px", fontFamily: "'Space Mono', monospace", border: "1px solid rgba(200,16,46,0.25)" }}>CURRENT</span>}
                    </div>
                    <h3 style={{ fontSize: "clamp(26px, 3vw, 42px)", fontWeight: 900, marginBottom: "8px", letterSpacing: "-0.02em", fontFamily: "'Cormorant Garamond', serif" }}>{exp.role}</h3>
                    <div className="flex flex-wrap gap-3 mb-8">
                      <span style={{ fontSize: "18px", color: "#D4A843", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}>{exp.company}</span>
                      <span style={{ fontSize: "13px", color: "rgba(248,244,238,0.3)", fontFamily: "'Space Mono', monospace" }}>{exp.location}</span>
                    </div>
                    <ul className="space-y-3">
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-3" style={{ fontSize: "17px", color: "rgba(248,244,238,0.5)", fontFamily: "'Cormorant Garamond', serif", lineHeight: 1.7 }}>
                          <span style={{ color: "#C8102E", marginTop: "5px", flexShrink: 0, fontSize: "11px" }}>◆</span> {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SKILLS ===== */}
        <section id="skills" className="w-full py-28 md:py-44 px-6 md:px-20 lg:px-32" style={{ borderTop: "1px solid rgba(57,58,71,0.3)" }}>
          <div className="max-w-7xl mx-auto">
            <div className="reveal-up flex items-center gap-4 mb-6">
              <span style={{ fontSize: "12px", letterSpacing: "0.4em", color: "#C8102E", fontFamily: "'Space Mono', monospace" }}>03 — SKILLS</span>
              <div className="gold-line flex-1" style={{ height: "1px", background: "linear-gradient(to right, #D4A843, transparent)" }} />
            </div>
            <h2 className="reveal-up" style={{ fontSize: "clamp(48px, 7vw, 110px)", fontWeight: 900, letterSpacing: "-0.04em", marginBottom: "72px", fontFamily: "'Cormorant Garamond', serif" }}>
              Technical <span style={{ color: "#C8102E", fontStyle: "italic" }}>Arsenal</span><span style={{ color: "#D4A843" }}>.</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12">
              {skills.map((skill, i) => (
                <div key={i} className="reveal-up" onMouseEnter={() => setActiveSkill(i)} onMouseLeave={() => setActiveSkill(null)}>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-4">
                      <span style={{ fontSize: "22px", color: activeSkill === i ? "#C8102E" : "#D4A843" }}>{skill.icon}</span>
                      <span style={{ fontSize: "15px", fontWeight: 700, letterSpacing: "0.2em", fontFamily: "'Space Mono', monospace", color: activeSkill === i ? "#C8102E" : "rgba(248,244,238,0.8)", textTransform: "uppercase", transition: "color 0.3s" }}>{skill.name}</span>
                    </div>
                    <span style={{ fontSize: "14px", fontFamily: "'Space Mono', monospace", color: activeSkill === i ? "#C8102E" : "#D4A843", transition: "color 0.3s" }}>{skill.level}%</span>
                  </div>
                  <div style={{ height: "2px", background: "rgba(57,58,71,0.5)", overflow: "hidden" }}>
                    <div className="skill-bar-fill" data-width={skill.level}
                      style={{ height: "100%", background: activeSkill === i ? "linear-gradient(to right, #8B0020, #C8102E, #FF2442)" : "linear-gradient(to right, #8B6914, #D4A843, #F0C96A)", width: "0%", transition: "background 0.3s" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== PROJECTS AUTO-SCROLL ===== */}
        <section id="portfolio" className="w-full py-28 md:py-44" style={{ borderTop: "1px solid rgba(57,58,71,0.3)" }}>
          <div className="max-w-7xl mx-auto px-6 md:px-20 lg:px-32">
            <div className="reveal-up flex items-center gap-4 mb-6">
              <span style={{ fontSize: "12px", letterSpacing: "0.4em", color: "#C8102E", fontFamily: "'Space Mono', monospace" }}>04 — PORTFOLIO</span>
              <div className="gold-line flex-1" style={{ height: "1px", background: "linear-gradient(to right, #D4A843, transparent)" }} />
            </div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
              <h2 className="reveal-up" style={{ fontSize: "clamp(48px, 7vw, 110px)", fontWeight: 900, letterSpacing: "-0.04em", fontFamily: "'Cormorant Garamond', serif" }}>
                Featured <span style={{ color: "#C8102E", fontStyle: "italic" }}>Projects</span><span style={{ color: "#D4A843" }}>.</span>
              </h2>
              <div className="reveal-right flex items-center gap-3 mt-4">
                <span style={{ fontSize: "12px", letterSpacing: "0.2em", color: "rgba(248,244,238,0.3)", fontFamily: "'Space Mono', monospace" }}>AUTO-SCROLLING</span>
                <div style={{ width: "8px", height: "8px", background: "#C8102E", borderRadius: "50%", animation: "pulse 1.5s ease-in-out infinite" }} />
              </div>
            </div>
          </div>

          {/* HORIZONTAL AUTO-SCROLL CONTAINER */}
          <div ref={projectScrollRef} style={{ display: "flex", gap: "24px", overflowX: "auto", paddingLeft: "calc(max(24px, (100vw - 1280px) / 2 + 80px))", paddingRight: "40px", paddingBottom: "20px", scrollbarWidth: "none", msOverflowStyle: "none", cursor: "grab" }}>
            {/* Duplicate for seamless loop */}
            {[...projects, ...projects].map((proj, idx) => (
              <a key={idx} href={proj.link} target="_blank" rel="noreferrer"
                style={{ flexShrink: 0, width: "380px", height: "480px", position: "relative", overflow: "hidden", border: "1px solid rgba(57,58,71,0.4)", display: "block", textDecoration: "none", transition: "all 0.5s", clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C8102E"; e.currentTarget.style.boxShadow = "0 0 60px rgba(200,16,46,0.25)"; e.currentTarget.style.transform = "translateY(-8px) scale(1.01)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(57,58,71,0.4)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0) scale(1)"; }}
              >
                {/* FULL CLEAR IMAGE */}
                <img src={proj.img} alt={proj.name}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 1, transition: "transform 0.7s ease", filter: "brightness(0.85)" }}
                />
                {/* Gradient overlay only at bottom */}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,7,16,0.97) 0%, rgba(8,7,16,0.6) 40%, rgba(8,7,16,0.1) 70%, transparent 100%)" }} />

                {/* Index */}
                <div style={{ position: "absolute", top: "20px", left: "20px", fontSize: "56px", fontWeight: 900, color: "rgba(255,255,255,0.12)", fontFamily: "'Cormorant Garamond', serif", lineHeight: 1, textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}>
                  {String((idx % projects.length) + 1).padStart(2, "0")}
                </div>
                <div style={{ position: "absolute", top: "20px", right: "20px", fontSize: "11px", letterSpacing: "0.2em", color: "rgba(212,168,67,0.9)", fontFamily: "'Space Mono', monospace", background: "rgba(8,7,16,0.7)", padding: "6px 12px", backdropFilter: "blur(8px)" }}>
                  {proj.year}
                </div>

                {/* Tech tags */}
                <div style={{ position: "absolute", top: "70px", left: "20px", display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {proj.tech.map((t, ti) => (
                    <span key={ti} style={{ fontSize: "10px", padding: "4px 10px", background: "rgba(8,7,16,0.8)", border: "1px solid rgba(200,16,46,0.3)", color: "#C8102E", fontFamily: "'Space Mono', monospace", letterSpacing: "0.1em", backdropFilter: "blur(8px)" }}>{t}</span>
                  ))}
                </div>

                <div style={{ position: "absolute", bottom: 0, left: 0, padding: "28px", width: "100%" }}>
                  <div style={{ fontSize: "10px", letterSpacing: "0.3em", color: "#C8102E", fontFamily: "'Space Mono', monospace", textTransform: "uppercase", marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ display: "inline-block", width: "20px", height: "1px", background: "#C8102E" }} />
                    {proj.cat}
                  </div>
                  <h3 style={{ fontSize: "28px", fontWeight: 900, letterSpacing: "-0.02em", fontFamily: "'Cormorant Garamond', serif", color: "#F8F4EE", marginBottom: "10px" }}>{proj.name}</h3>
                  <p style={{ fontSize: "14px", color: "rgba(248,244,238,0.55)", fontFamily: "'Cormorant Garamond', serif", lineHeight: 1.6, marginBottom: "16px" }}>{proj.desc}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#D4A843", fontSize: "11px", fontFamily: "'Space Mono', monospace", letterSpacing: "0.2em" }}>
                    <span>VISIT LIVE</span>
                    <span style={{ fontSize: "16px" }}>→</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ===== SERVICES ===== */}
        <section id="services" className="w-full py-28 md:py-44 px-6 md:px-20 lg:px-32" style={{ borderTop: "1px solid rgba(57,58,71,0.3)" }}>
          <div className="max-w-7xl mx-auto">
            <div className="reveal-up flex items-center gap-4 mb-6">
              <span style={{ fontSize: "12px", letterSpacing: "0.4em", color: "#C8102E", fontFamily: "'Space Mono', monospace" }}>05 — SERVICES</span>
              <div className="gold-line flex-1" style={{ height: "1px", background: "linear-gradient(to right, #D4A843, transparent)" }} />
            </div>
            <h2 className="reveal-up" style={{ fontSize: "clamp(48px, 7vw, 110px)", fontWeight: 900, letterSpacing: "-0.04em", marginBottom: "72px", fontFamily: "'Cormorant Garamond', serif" }}>
              What I <span style={{ color: "#C8102E", fontStyle: "italic" }}>Offer</span><span style={{ color: "#D4A843" }}>.</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { icon: "⚡", title: "Laravel Development", desc: "Enterprise-grade web applications built on Laravel with clean MVC architecture, secure APIs, and scalable database design." },
                { icon: "🛒", title: "E-Commerce Solutions", desc: "Full-featured online stores with payment gateways, inventory management, and mobile-first responsive design." },
                { icon: "◉", title: "ERP / ERPNext", desc: "Custom ERP modules, business process automation with n8n, and seamless ERPNext integration tailored to your workflow." },
                { icon: "◬", title: "3D Frontend Experiences", desc: "Immersive Three.js and React Three Fiber experiences that transform ordinary websites into unforgettable digital art." },
                { icon: "⟳", title: "REST API Development", desc: "Robust, secure, and well-documented REST APIs that power mobile apps, third-party integrations, and microservices." },
                { icon: "✦", title: "LMS / EdTech Platforms", desc: "Learning management systems with course builders, student dashboards, progress tracking, and live class integration." },
              ].map((service, i) => (
                <div key={i} className="reveal-up"
                  style={{ background: "rgba(57,58,71,0.05)", border: "1px solid rgba(57,58,71,0.25)", padding: "44px 38px", transition: "all 0.4s", position: "relative", overflow: "hidden", clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(200,16,46,0.06)"; e.currentTarget.style.borderColor = "rgba(200,16,46,0.3)"; e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = "0 24px 60px rgba(200,16,46,0.1)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(57,58,71,0.05)"; e.currentTarget.style.borderColor = "rgba(57,58,71,0.25)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ fontSize: "32px", marginBottom: "26px", color: "#D4A843" }}>{service.icon}</div>
                  <h3 style={{ fontSize: "22px", fontWeight: 900, marginBottom: "16px", letterSpacing: "-0.01em", fontFamily: "'Cormorant Garamond', serif" }}>{service.title}</h3>
                  <p style={{ fontSize: "17px", color: "rgba(248,244,238,0.45)", lineHeight: 1.9, fontFamily: "'Cormorant Garamond', serif" }}>{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== REVIEWS ===== */}
        <section id="reviews" className="w-full py-28 md:py-44 px-6 md:px-20 lg:px-32" style={{ borderTop: "1px solid rgba(57,58,71,0.3)" }}>
          <div className="max-w-7xl mx-auto">
            <div className="reveal-up flex items-center gap-4 mb-6">
              <span style={{ fontSize: "12px", letterSpacing: "0.4em", color: "#C8102E", fontFamily: "'Space Mono', monospace" }}>06 — TESTIMONIALS</span>
              <div className="gold-line flex-1" style={{ height: "1px", background: "linear-gradient(to right, #D4A843, transparent)" }} />
            </div>
            <h2 className="reveal-up" style={{ fontSize: "clamp(48px, 7vw, 110px)", fontWeight: 900, letterSpacing: "-0.04em", marginBottom: "72px", fontFamily: "'Cormorant Garamond', serif" }}>
              Client <span style={{ color: "#C8102E", fontStyle: "italic" }}>Reviews</span><span style={{ color: "#D4A843" }}>.</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((review, i) => (
                <div key={i} className="reveal-up"
                  style={{ background: "rgba(57,58,71,0.07)", border: "1px solid rgba(57,58,71,0.25)", padding: "44px 38px", position: "relative", overflow: "hidden", transition: "all 0.4s", clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(200,16,46,0.35)"; e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = "0 24px 60px rgba(200,16,46,0.1)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(57,58,71,0.25)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ position: "absolute", top: "-20px", right: "16px", fontSize: "160px", fontFamily: "'Cormorant Garamond', serif", color: "rgba(200,16,46,0.05)", lineHeight: 1 }}>"</div>
                  <div className="flex gap-1 mb-6">{[1,2,3,4,5].map((s) => <span key={s} style={{ color: "#D4A843", fontSize: "16px" }}>★</span>)}</div>
                  <p style={{ fontSize: "18px", color: "rgba(248,244,238,0.6)", lineHeight: 1.9, fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", marginBottom: "32px" }}>"{review.text}"</p>
                  <div style={{ borderTop: "1px solid rgba(57,58,71,0.4)", paddingTop: "24px" }}>
                    <div style={{ fontWeight: 900, fontSize: "20px", marginBottom: "6px", fontFamily: "'Cormorant Garamond', serif" }}>{review.name}</div>
                    <div style={{ fontSize: "11px", letterSpacing: "0.25em", color: "#C8102E", fontFamily: "'Space Mono', monospace", textTransform: "uppercase" }}>{review.company}</div>
                    <div style={{ fontSize: "12px", color: "rgba(248,244,238,0.25)", fontFamily: "'Space Mono', monospace", marginTop: "5px" }}>{review.country}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CONTACT ===== */}
        <section id="contact" className="w-full py-28 md:py-44 px-6 md:px-20 lg:px-32 flex flex-col items-center text-center" style={{ borderTop: "1px solid rgba(57,58,71,0.3)" }}>
          <div className="max-w-5xl mx-auto w-full">
            <div className="reveal-up flex items-center justify-center gap-5 mb-8">
              <div style={{ width: "80px", height: "1px", background: "linear-gradient(to left, #C8102E, transparent)" }} />
              <span style={{ fontSize: "12px", letterSpacing: "0.4em", color: "#C8102E", fontFamily: "'Space Mono', monospace" }}>07 — CONTACT</span>
              <div style={{ width: "80px", height: "1px", background: "linear-gradient(to right, #C8102E, transparent)" }} />
            </div>
            <h2 className="reveal-up" style={{ fontSize: "clamp(80px, 15vw, 220px)", fontWeight: 900, lineHeight: 0.9, letterSpacing: "-0.05em", marginBottom: "36px", fontFamily: "'Cormorant Garamond', serif" }}>
              <span style={{ color: "transparent", WebkitTextStroke: "1px rgba(248,244,238,0.1)" }}>Let's</span><br />
              <span style={{ color: "#C8102E", textShadow: "0 0 120px rgba(200,16,46,0.4)" }}>Talk<span style={{ color: "#D4A843" }}>.</span></span>
            </h2>
            <p className="reveal-up" style={{ fontSize: "22px", color: "rgba(248,244,238,0.45)", fontFamily: "'Cormorant Garamond', serif", maxWidth: "580px", margin: "0 auto 56px", lineHeight: 1.9 }}>
              Ready to build something extraordinary? Let's collaborate and craft a digital experience that sets you apart.
            </p>
            <div className="reveal-up flex flex-col sm:flex-row gap-5 justify-center mb-20">
              <a href="mailto:romanaidressekfa@gmail.com"
                style={{ background: "linear-gradient(135deg, #C8102E, #8B0020)", color: "#F8F4EE", padding: "20px 56px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.3em", fontFamily: "'Space Mono', monospace", textTransform: "uppercase", textDecoration: "none", boxShadow: "0 0 60px rgba(200,16,46,0.4)", transition: "all 0.3s", clipPath: "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)" }}
                onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 90px rgba(200,16,46,0.65)")}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 60px rgba(200,16,46,0.4)")}
              >Send an Email</a>
              <a href="https://wa.me/8801307957682" target="_blank"
                style={{ border: "1px solid rgba(37,211,102,0.4)", color: "#25D366", padding: "20px 56px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.3em", fontFamily: "'Space Mono', monospace", textTransform: "uppercase", textDecoration: "none", transition: "all 0.3s", clipPath: "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(37,211,102,0.1)"; e.currentTarget.style.borderColor = "#25D366"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(37,211,102,0.4)"; }}
              >WhatsApp Me</a>
            </div>
            <div className="reveal-up grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
              {[
                { label: "Email", value: "romanaidressekfa@gmail.com", icon: "✉" },
                { label: "WhatsApp", value: "+880 1307 957 682", icon: "◉" },
                { label: "Location", value: "Dhaka, Bangladesh", icon: "◈" },
              ].map((info, i) => (
                <div key={i} style={{ background: "rgba(57,58,71,0.08)", border: "1px solid rgba(57,58,71,0.3)", padding: "30px", clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}>
                  <div style={{ fontSize: "22px", marginBottom: "12px", color: "#C8102E" }}>{info.icon}</div>
                  <div style={{ fontSize: "10px", letterSpacing: "0.3em", color: "#D4A843", fontFamily: "'Space Mono', monospace", textTransform: "uppercase", marginBottom: "8px" }}>{info.label}</div>
                  <div style={{ fontSize: "17px", color: "rgba(248,244,238,0.65)", fontFamily: "'Cormorant Garamond', serif" }}>{info.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ borderTop: "1px solid rgba(57,58,71,0.3)", padding: "48px 80px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", background: "rgba(8,7,16,0.8)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ width: "40px", height: "1px", background: "#C8102E" }} />
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", fontWeight: 900, color: "#D4A843", letterSpacing: "0.25em" }}>EKFA.</div>
            <div style={{ width: "40px", height: "1px", background: "#C8102E" }} />
          </div>
          <p style={{ fontSize: "11px", letterSpacing: "0.3em", color: "rgba(248,244,238,0.18)", fontFamily: "'Space Mono', monospace", textTransform: "uppercase" }}>
            © 2026 Romana Idress Ekfa — All Rights Reserved
          </p>
        </footer>
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600;1,700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Space+Mono:wght@400;700&display=swap');
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes rotateSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes scanLine { 0% { top: 10%; opacity: 0; } 20% { opacity: 1; } 80% { opacity: 1; } 100% { top: 90%; opacity: 0; } }
        @keyframes subtlePulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
        @keyframes floatBadge { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        @keyframes bounce { 0%, 100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(-10px); } }
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.85); } }
        * { cursor: none !important; }
        ::selection { background: #C8102E; color: #F8F4EE; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #080710; }
        ::-webkit-scrollbar-thumb { background: #C8102E; border-radius: 2px; }
        div[style*="overflowX: auto"]::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
