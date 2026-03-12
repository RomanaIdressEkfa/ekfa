"use client";

import Link from "next/link";
import { useState } from "react";

// ==========================================
// LUXURY PALETTE
// Obsidian:  #0C0B0F
// Charcoal:  #393A47
// Crimson:   #C8102E
// Gold:      #D4A843
// White:     #F8F4EE
// ==========================================

const allProjects = [
  {
    id: 1,
    name: "TROUBLESHOOT",
    cat: "Laravel",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800",
    link: "#",
    year: "2024",
    desc: "A comprehensive tech troubleshooting marketplace built on Laravel with real-time expert matching.",
  },
  {
    id: 2,
    name: "PICKARRO BD",
    cat: "E-Commerce",
    img: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800",
    link: "#",
    year: "2024",
    desc: "Full-featured e-commerce platform with payment gateways, vendor management, and analytics.",
  },
  {
    id: 3,
    name: "ALFURQAAN",
    cat: "LMS",
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800",
    link: "#",
    year: "2023",
    desc: "Islamic learning management system with live classes, progress tracking, and certificate generation.",
  },
  {
    id: 4,
    name: "METRO EXPRESS",
    cat: "ERP / SaaS",
    img: "https://images.unsplash.com/photo-1586528116311-ad8ed7c80a0e?q=80&w=800",
    link: "#",
    year: "2023",
    desc: "Logistics ERP with route optimization, real-time tracking, and automated dispatch management.",
  },
  {
    id: 5,
    name: "URBAN MART",
    cat: "E-Commerce",
    img: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=800",
    link: "#",
    year: "2024",
    desc: "Modern Next.js-powered urban retail store with smart recommendations and fast checkout.",
  },
  {
    id: 6,
    name: "PRIME LUCID",
    cat: "E-Commerce",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800",
    link: "#",
    year: "2025",
    desc: "Mobile-first luxury e-commerce experience with immersive product showcases.",
  },
  {
    id: 7,
    name: "TECH ZONE",
    cat: "Landing Page",
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800",
    link: "#",
    year: "2024",
    desc: "High-converting tech product landing page with 3D animations and dynamic content.",
  },
  {
    id: 8,
    name: "GYM PORTAL",
    cat: "Landing Page",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800",
    link: "#",
    year: "2024",
    desc: "Premium fitness portal with membership management, class booking, and trainer profiles.",
  },
  {
    id: 9,
    name: "SCHOOL JALAN",
    cat: "LMS",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800",
    link: "#",
    year: "2023",
    desc: "Complete school management system with attendance, grading, and parent communication portal.",
  },
  {
    id: 10,
    name: "HR SYSTEM",
    cat: "ERP / SaaS",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800",
    link: "#",
    year: "2025",
    desc: "Enterprise HR SaaS with payroll automation, leave management, and performance reviews.",
  },
  {
    id: 11,
    name: "AGENCY WEB",
    cat: "Landing Page",
    img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=800",
    link: "#",
    year: "2024",
    desc: "Award-winning creative agency website with immersive scroll animations and portfolio showcase.",
  },
  {
    id: 12,
    name: "FOOD APP API",
    cat: "Laravel",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800",
    link: "#",
    year: "2024",
    desc: "Scalable food delivery REST API with multi-restaurant support, real-time order tracking.",
  },
  {
    id: 13,
    name: "SURMA TECH",
    cat: "Laravel",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800",
    link: "#",
    year: "2024",
    desc: "IT services portal with ticketing system, SLA tracking, and automated client reporting.",
  },
  {
    id: 14,
    name: "AQUARIUM IOT",
    cat: "ERP / SaaS",
    img: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800",
    link: "#",
    year: "2025",
    desc: "IoT-driven aquarium management platform with ML-based water quality prediction and alerts.",
  },
];

const categories = [
  "All",
  "E-Commerce",
  "Landing Page",
  "LMS",
  "Laravel",
  "ERP / SaaS",
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filteredProjects =
    activeFilter === "All"
      ? allProjects
      : allProjects.filter((p) => p.cat === activeFilter);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0C0B0F",
        color: "#F8F4EE",
        fontFamily: "'Bodoni Moda', 'Didot', Georgia, serif",
        cursor: "none",
        overflowX: "hidden",
      }}
      className="selection:bg-[#C8102E] selection:text-white"
    >
      {/* NOISE */}
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px",
        }}
      />

      {/* GRID BG */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(57,58,71,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(57,58,71,0.12) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* GLOW EFFECTS */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 0% 0%, rgba(200,16,46,0.06) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 100% 100%, rgba(212,168,67,0.05) 0%, transparent 60%)",
        }}
      />

      {/* HEADER */}
      <header
        className="fixed top-0 left-0 w-full z-50 px-6 md:px-16 py-5"
        style={{
          background:
            "linear-gradient(to bottom, rgba(12,11,15,0.98) 0%, transparent 100%)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(200,16,46,0.1)",
        }}
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                border: "1px solid #D4A843",
                borderRadius: "50%",
                padding: "2px",
              }}
            >
              <img
                src="/logo.png"
                alt="Ekfa"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Bodoni Moda', serif",
                  fontSize: "20px",
                  fontWeight: 700,
                  letterSpacing: "0.3em",
                  color: "#D4A843",
                }}
              >
                EKFA
              </div>
              <div
                style={{
                  fontSize: "8px",
                  letterSpacing: "0.4em",
                  color: "rgba(212,168,67,0.5)",
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                FULL STACK DEV
              </div>
            </div>
          </div>

          <Link
            href="/"
            style={{
              fontSize: "10px",
              letterSpacing: "0.25em",
              color: "rgba(248,244,238,0.5)",
              fontFamily: "'Space Mono', monospace",
              textTransform: "uppercase",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              transition: "color 0.3s",
              border: "1px solid rgba(200,16,46,0.2)",
              padding: "10px 24px",
              background: "transparent",
              clipPath:
                "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#C8102E";
              e.currentTarget.style.borderColor = "#C8102E";
              e.currentTarget.style.background = "rgba(200,16,46,0.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(248,244,238,0.5)";
              e.currentTarget.style.borderColor = "rgba(200,16,46,0.2)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            ← HOME
          </Link>
        </div>
      </header>

      <main style={{ position: "relative", zIndex: 10 }}>
        {/* PAGE HERO */}
        <section className="pt-44 pb-24 px-6 md:px-20 lg:px-32 max-w-7xl mx-auto">
          {/* BIG BG TEXT */}
          <div
            style={{
              position: "absolute",
              top: "160px",
              left: "50%",
              transform: "translateX(-50%)",
              fontSize: "clamp(80px, 20vw, 280px)",
              fontWeight: 900,
              color: "transparent",
              WebkitTextStroke: "1px rgba(57,58,71,0.12)",
              letterSpacing: "-0.05em",
              pointerEvents: "none",
              userSelect: "none",
              whiteSpace: "nowrap",
              fontFamily: "'Bodoni Moda', serif",
              zIndex: 0,
            }}
          >
            WORKS
          </div>

          <div style={{ position: "relative", zIndex: 2 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                marginBottom: "28px",
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "2px",
                  background: "linear-gradient(to right, #C8102E, transparent)",
                }}
              />
              <span
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.4em",
                  color: "#C8102E",
                  fontFamily: "'Space Mono', monospace",
                  textTransform: "uppercase",
                }}
              >
                Complete Portfolio
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(64px, 12vw, 160px)",
                fontWeight: 900,
                lineHeight: 0.9,
                letterSpacing: "-0.05em",
                fontFamily: "'Bodoni Moda', serif",
                marginBottom: "24px",
              }}
            >
              All{" "}
              <span style={{ color: "#C8102E", fontStyle: "italic" }}>
                Projects
              </span>
              <span style={{ color: "#D4A843" }}>.</span>
            </h1>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "24px",
                marginTop: "28px",
              }}
            >
              <p
                style={{
                  fontSize: "18px",
                  color: "rgba(248,244,238,0.45)",
                  fontFamily: "'Bodoni Moda', serif",
                  fontStyle: "italic",
                  maxWidth: "500px",
                  lineHeight: 1.8,
                }}
              >
                Every project is a story of precision, creativity, and
                relentless pursuit of excellence.
              </p>
              <div style={{ display: "flex", gap: "24px", marginLeft: "auto" }}>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: "42px",
                      fontWeight: 900,
                      color: "#C8102E",
                      fontFamily: "'Bodoni Moda', serif",
                      lineHeight: 1,
                    }}
                  >
                    {allProjects.length}+
                  </div>
                  <div
                    style={{
                      fontSize: "8px",
                      letterSpacing: "0.3em",
                      color: "rgba(248,244,238,0.3)",
                      fontFamily: "'Space Mono', monospace",
                    }}
                  >
                    PROJECTS
                  </div>
                </div>
                <div
                  style={{ width: "1px", background: "rgba(57,58,71,0.5)" }}
                />
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: "42px",
                      fontWeight: 900,
                      color: "#D4A843",
                      fontFamily: "'Bodoni Moda', serif",
                      lineHeight: 1,
                    }}
                  >
                    6
                  </div>
                  <div
                    style={{
                      fontSize: "8px",
                      letterSpacing: "0.3em",
                      color: "rgba(248,244,238,0.3)",
                      fontFamily: "'Space Mono', monospace",
                    }}
                  >
                    CATEGORIES
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FILTERS */}
        <section
          className="px-6 md:px-20 lg:px-32 pb-16 max-w-7xl mx-auto"
          style={{ position: "relative", zIndex: 10 }}
        >
          <div
            style={{
              borderTop: "1px solid rgba(57,58,71,0.3)",
              paddingTop: "40px",
            }}
          >
            <div
              style={{
                fontSize: "8px",
                letterSpacing: "0.4em",
                color: "rgba(248,244,238,0.25)",
                fontFamily: "'Space Mono', monospace",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              Filter by Category
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              {categories.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => setActiveFilter(cat)}
                  style={{
                    padding: "12px 28px",
                    fontSize: "9px",
                    fontWeight: 700,
                    letterSpacing: "0.3em",
                    fontFamily: "'Space Mono', monospace",
                    textTransform: "uppercase",
                    transition: "all 0.3s",
                    cursor: "none",
                    border:
                      activeFilter === cat
                        ? "1px solid #C8102E"
                        : "1px solid rgba(57,58,71,0.4)",
                    background:
                      activeFilter === cat
                        ? "rgba(200,16,46,0.12)"
                        : "transparent",
                    color:
                      activeFilter === cat
                        ? "#C8102E"
                        : "rgba(248,244,238,0.4)",
                    boxShadow:
                      activeFilter === cat
                        ? "0 0 25px rgba(200,16,46,0.2)"
                        : "none",
                    clipPath:
                      "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)",
                  }}
                >
                  {cat}
                  {activeFilter === cat && (
                    <span style={{ marginLeft: "8px", color: "#D4A843" }}>
                      ✦
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS GRID */}
        <section className="px-6 md:px-20 lg:px-32 pb-32 max-w-7xl mx-auto">
          <div
            style={{
              marginBottom: "32px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span
              style={{
                fontSize: "10px",
                letterSpacing: "0.3em",
                color: "rgba(248,244,238,0.25)",
                fontFamily: "'Space Mono', monospace",
              }}
            >
              SHOWING {filteredProjects.length} PROJECT
              {filteredProjects.length !== 1 ? "S" : ""}
            </span>
            <div
              style={{
                flex: 1,
                height: "1px",
                background:
                  "linear-gradient(to right, rgba(57,58,71,0.4), transparent)",
              }}
            />
          </div>

          {filteredProjects.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "120px 0",
                color: "rgba(248,244,238,0.25)",
                fontFamily: "'Space Mono', monospace",
                fontSize: "12px",
                letterSpacing: "0.3em",
              }}
            >
              NO PROJECTS IN THIS CATEGORY
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
                gap: "20px",
              }}
            >
              {filteredProjects.map((proj, idx) => (
                <a
                  key={proj.id}
                  href={proj.link}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => setHoveredId(proj.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    position: "relative",
                    height: "380px",
                    overflow: "hidden",
                    border: `1px solid ${hoveredId === proj.id ? "#C8102E" : "rgba(57,58,71,0.3)"}`,
                    cursor: "none",
                    transition: "all 0.5s",
                    display: "block",
                    textDecoration: "none",
                    clipPath:
                      "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))",
                    boxShadow:
                      hoveredId === proj.id
                        ? "0 0 60px rgba(200,16,46,0.18), inset 0 0 60px rgba(200,16,46,0.03)"
                        : "none",
                    transform:
                      hoveredId === proj.id
                        ? "translateY(-8px)"
                        : "translateY(0)",
                  }}
                >
                  {/* IMAGE */}
                  <img
                    src={proj.img}
                    alt={proj.name}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      opacity: hoveredId === proj.id ? 0.65 : 0.3,
                      transition: "all 0.7s",
                      filter:
                        hoveredId === proj.id
                          ? "grayscale(0%)"
                          : "grayscale(50%)",
                      transform:
                        hoveredId === proj.id ? "scale(1.08)" : "scale(1)",
                    }}
                  />

                  {/* GRADIENT */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(12,11,15,0.99) 0%, rgba(12,11,15,0.55) 55%, rgba(12,11,15,0.2) 100%)",
                    }}
                  />

                  {/* TOP CORNER ACCENT */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      width: "60px",
                      height: "60px",
                      background: `linear-gradient(225deg, ${hoveredId === proj.id ? "rgba(200,16,46,0.25)" : "rgba(212,168,67,0.08)"} 0%, transparent 60%)`,
                      transition: "all 0.5s",
                    }}
                  />

                  {/* INDEX */}
                  <div
                    style={{
                      position: "absolute",
                      top: "20px",
                      left: "24px",
                      fontSize: "56px",
                      fontWeight: 900,
                      color: "rgba(57,58,71,0.25)",
                      fontFamily: "'Bodoni Moda', serif",
                      lineHeight: 1,
                      transition: "color 0.5s",
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </div>

                  {/* YEAR */}
                  <div
                    style={{
                      position: "absolute",
                      top: "28px",
                      right: "24px",
                      fontSize: "9px",
                      letterSpacing: "0.2em",
                      color:
                        hoveredId === proj.id
                          ? "#D4A843"
                          : "rgba(212,168,67,0.4)",
                      fontFamily: "'Space Mono', monospace",
                      transition: "color 0.3s",
                    }}
                  >
                    {proj.year}
                  </div>

                  {/* CAT PILL */}
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "24px",
                      transform:
                        hoveredId === proj.id
                          ? "translateY(-50%) scale(1)"
                          : "translateY(-50%) scale(0.95)",
                      opacity: hoveredId === proj.id ? 1 : 0,
                      transition: "all 0.4s",
                      background: "rgba(200,16,46,0.9)",
                      padding: "6px 16px",
                      fontSize: "8px",
                      letterSpacing: "0.25em",
                      color: "#F8F4EE",
                      fontFamily: "'Space Mono', monospace",
                      textTransform: "uppercase",
                      clipPath:
                        "polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)",
                    }}
                  >
                    {proj.cat}
                  </div>

                  {/* BOTTOM */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      padding: "28px 24px",
                      width: "100%",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginBottom: "10px",
                      }}
                    >
                      <div
                        style={{
                          width: hoveredId === proj.id ? "40px" : "16px",
                          height: "1px",
                          background: "#C8102E",
                          transition: "width 0.4s",
                        }}
                      />
                      <span
                        style={{
                          fontSize: "8px",
                          letterSpacing: "0.3em",
                          color: "#C8102E",
                          fontFamily: "'Space Mono', monospace",
                          textTransform: "uppercase",
                          opacity: hoveredId === proj.id ? 1 : 0.5,
                          transition: "opacity 0.3s",
                        }}
                      >
                        {proj.cat}
                      </span>
                    </div>
                    <h3
                      style={{
                        fontSize: "26px",
                        fontWeight: 900,
                        letterSpacing: "-0.02em",
                        fontFamily: "'Bodoni Moda', serif",
                        color: "#F8F4EE",
                        marginBottom: "10px",
                      }}
                    >
                      {proj.name}
                    </h3>
                    <p
                      style={{
                        fontSize: "13px",
                        color: "rgba(248,244,238,0.4)",
                        fontFamily: "'Bodoni Moda', serif",
                        fontStyle: "italic",
                        lineHeight: 1.7,
                        maxHeight: hoveredId === proj.id ? "60px" : "0",
                        overflow: "hidden",
                        transition: "max-height 0.4s, opacity 0.4s",
                        opacity: hoveredId === proj.id ? 1 : 0,
                      }}
                    >
                      {proj.desc}
                    </p>

                    {/* ARROW */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginTop: "16px",
                        opacity: hoveredId === proj.id ? 1 : 0,
                        transform:
                          hoveredId === proj.id
                            ? "translateX(0)"
                            : "translateX(-20px)",
                        transition: "all 0.4s",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "9px",
                          letterSpacing: "0.3em",
                          color: "#D4A843",
                          fontFamily: "'Space Mono', monospace",
                          textTransform: "uppercase",
                        }}
                      >
                        VIEW PROJECT
                      </span>
                      <span style={{ color: "#D4A843", fontSize: "14px" }}>
                        →
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* CTA */}
        <section
          style={{
            borderTop: "1px solid rgba(57,58,71,0.3)",
            padding: "100px 80px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(200,16,46,0.05) 0%, transparent 70%)",
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 2,
              maxWidth: "700px",
              margin: "0 auto",
            }}
          >
            <div
              style={{
                fontSize: "8px",
                letterSpacing: "0.5em",
                color: "#C8102E",
                fontFamily: "'Space Mono', monospace",
                marginBottom: "24px",
              }}
            >
              READY TO BUILD?
            </div>
            <h2
              style={{
                fontSize: "clamp(48px, 8vw, 100px)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                fontFamily: "'Bodoni Moda', serif",
                marginBottom: "28px",
                lineHeight: 0.95,
              }}
            >
              Let's Create
              <br />
              <span style={{ color: "#C8102E", fontStyle: "italic" }}>
                Something
              </span>
              <br />
              <span style={{ color: "#D4A843" }}>
                Extraordinary<span style={{ color: "#F8F4EE" }}>.</span>
              </span>
            </h2>
            <p
              style={{
                fontSize: "17px",
                color: "rgba(248,244,238,0.4)",
                fontFamily: "'Bodoni Moda', serif",
                lineHeight: 1.9,
                marginBottom: "48px",
              }}
            >
              Have a project in mind? Let's collaborate and build something
              remarkable together.
            </p>
            <div
              style={{
                display: "flex",
                gap: "16px",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <a
                href="mailto:romanaidressekfa@gmail.com"
                style={{
                  background: "linear-gradient(135deg, #C8102E, #8B0020)",
                  color: "#F8F4EE",
                  padding: "18px 52px",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.3em",
                  fontFamily: "'Space Mono', monospace",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  boxShadow: "0 0 60px rgba(200,16,46,0.4)",
                  transition: "all 0.3s",
                  clipPath:
                    "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)",
                  cursor: "none",
                }}
              >
                Hire Me
              </a>
              <Link
                href="/"
                style={{
                  border: "1px solid rgba(212,168,67,0.4)",
                  color: "#D4A843",
                  padding: "18px 52px",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.3em",
                  fontFamily: "'Space Mono', monospace",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "all 0.3s",
                  clipPath:
                    "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)",
                  cursor: "none",
                }}
              >
                ← Back Home
              </Link>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer
          style={{
            borderTop: "1px solid rgba(57,58,71,0.3)",
            padding: "48px 80px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{ width: "40px", height: "1px", background: "#C8102E" }}
            />
            <div
              style={{
                fontFamily: "'Bodoni Moda', serif",
                fontSize: "28px",
                fontWeight: 900,
                color: "#D4A843",
                letterSpacing: "0.25em",
              }}
            >
              EKFA.
            </div>
            <div
              style={{ width: "40px", height: "1px", background: "#C8102E" }}
            />
          </div>
          <p
            style={{
              fontSize: "9px",
              letterSpacing: "0.3em",
              color: "rgba(248,244,238,0.18)",
              fontFamily: "'Space Mono', monospace",
              textTransform: "uppercase",
            }}
          >
            © 2026 Romana Idress Ekfa — All Rights Reserved
          </p>
        </footer>
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700;1,900&family=Space+Mono:wght@400;700&display=swap');
        * { cursor: none !important; }
        ::selection { background: #C8102E; color: #F8F4EE; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}
