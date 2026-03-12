"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".exp-card", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  },[]);

  return (
    <section ref={sectionRef} id="experience" className="py-24 px-8 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-12 text-center text-white">
        Professional <span className="text-[#FF3125]">Experience</span>
      </h2>
      
      <div className="space-y-8 border-l-2 border-[#FF3125]/30 pl-8 ml-4">
        
        {/* Experience 1 */}
        <div className="exp-card relative bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-[#FF3125]/50 transition-colors backdrop-blur-sm">
          <div className="absolute w-4 h-4 bg-[#FF3125] rounded-full -left-[41px] top-8 shadow-[0_0_10px_#FF3125]"></div>
          <h3 className="text-2xl font-bold text-white">Full Stack Laravel Developer</h3>
          <h4 className="text-lg text-[#FF3125] font-semibold mb-2">Unique Business Systems Limited</h4>
          <p className="text-gray-400 text-sm mb-4">February 2025 – Present | Banani, Dhaka</p>
          <ul className="list-disc list-inside text-gray-300 space-y-1 text-sm">
            <li>Lead the development department, coordinating cross-functional teams.</li>
            <li>Developed and maintained 50+ enterprise applications using MVC & OOP.</li>
            <li>Customize ERPNext modules and setup n8n workflow automation.</li>
          </ul>
        </div>

        {/* Experience 2 */}
        <div className="exp-card relative bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-[#FF3125]/50 transition-colors backdrop-blur-sm">
          <div className="absolute w-4 h-4 bg-gray-500 rounded-full -left-[41px] top-8"></div>
          <h3 className="text-2xl font-bold text-white">Software Developer (Part-time)</h3>
          <h4 className="text-lg text-[#FF3125] font-semibold mb-2">Cyber Home & Agency</h4>
          <p className="text-gray-400 text-sm mb-4">March 2023 – Present | Texas, USA</p>
          <ul className="list-disc list-inside text-gray-300 space-y-1 text-sm">
            <li>Analyze system requirements, workflows, and data structures.</li>
            <li>Write clean, maintainable code following OOP principles.</li>
          </ul>
        </div>

      </div>
    </section>
  );
}