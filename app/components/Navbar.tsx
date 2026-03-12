"use client";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#19132F]/80 backdrop-blur-md border-b border-[#FF3125]/20 px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        {/* লোগো public ফোল্ডার থেকে আসবে */}
        <Image src="/logo.png" alt="Ekfa Logo" width={40} height={40} className="rounded-full" />
        <span className="text-xl font-bold text-white tracking-wider">EKFA</span>
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium">
        <Link href="#about" className="hover:text-[#FF3125] transition-colors">About</Link>
        <Link href="#experience" className="hover:text-[#FF3125] transition-colors">Experience</Link>
        <Link href="#projects" className="hover:text-[#FF3125] transition-colors">Projects</Link>
        <Link href="#contact" className="hover:text-[#FF3125] transition-colors">Contact</Link>
      </div>
      <button className="bg-[#FF3125] text-white px-5 py-2 rounded-full font-semibold shadow-[0_0_15px_rgba(255,49,37,0.5)] hover:scale-105 transition-transform">
        Hire Me
      </button>
    </nav>
  );
}