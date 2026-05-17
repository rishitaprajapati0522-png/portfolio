"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

const titles = [
  "AI Engineer",
  "Machine Learning Developer",
  "Generative AI Enthusiast",
];

export default function Hero() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitlesRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      titleRef.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2 }
    )
      .fromTo(
        subtitlesRef.current?.children || [],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15 },
        "-=0.6"
      )
      .fromTo(
        descRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.4"
      )
      .fromTo(
        ctaRef.current?.children || [],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
        "-=0.3"
      );
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.6,
        }}
      >
        <source src="/videos/landing_page.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, var(--bg-overlay-light) 60%, var(--bg-primary) 100%)",
          zIndex: 1,
        }}
      />

      {/* Grid background */}
      <div className="grid-bg" style={{ zIndex: 1 }} />

      {/* Ambient glows */}
      <div
        className="ambient-glow"
        style={{
          width: "600px",
          height: "600px",
          background: "var(--accent-cyan)",
          top: "10%",
          right: "-10%",
          opacity: 0.06,
        }}
      />
      <div
        className="ambient-glow"
        style={{
          width: "400px",
          height: "400px",
          background: "var(--accent-purple)",
          bottom: "10%",
          left: "-5%",
          opacity: 0.08,
        }}
      />

      {/* Content */}
      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 2,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          alignItems: "center",
          gap: "60px",
          minHeight: "100vh",
          paddingTop: "120px",
          paddingBottom: "80px",
        }}
      >
        {/* Left: Content */}
        <div>
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              background: "rgba(0, 229, 255, 0.06)",
              border: "1px solid rgba(0, 229, 255, 0.12)",
              borderRadius: "100px",
              marginBottom: "32px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#00e5ff",
                boxShadow: "0 0 12px rgba(0,229,255,0.5)",
                animation: "pulse-glow 2s ease-in-out infinite",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-secondary)",
                fontSize: "0.7rem",
                fontWeight: 500,
                letterSpacing: "0.12em",
                color: "var(--accent-cyan)",
              }}
            >
              SYSTEM ONLINE
            </span>
          </motion.div>

          {/* Name */}
          <h1
            ref={titleRef}
            style={{
              opacity: 0,
              fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              marginBottom: "24px",
            }}
          >
            Rishita
            <br />
            <span className="gradient-text">Prajapati</span>
          </h1>

          {/* Titles */}
          <div
            ref={subtitlesRef}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "28px",
            }}
          >
            {titles.map((title, i) => (
              <span
                key={i}
                style={{
                  padding: "6px 16px",
                  background: "var(--glass-light)",
                  border: "1px solid var(--glass-border-light)",
                  borderRadius: "8px",
                  fontFamily: "var(--font-secondary)",
                  fontSize: "0.8rem",
                  color: "var(--text-secondary)",
                  letterSpacing: "0.02em",
                }}
              >
                {title}
              </span>
            ))}
          </div>

          {/* Description */}
          <p
            ref={descRef}
            style={{
              opacity: 0,
              fontFamily: "var(--font-secondary)",
              fontSize: "1.05rem",
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              maxWidth: "500px",
              marginBottom: "40px",
            }}
          >
            Building intelligent systems at the intersection of AI research
            and real-world innovation. IEEE Vice Chairperson & GDG Content
            Lead shaping the future of technology.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <a href="#projects" className="btn-primary" style={{ textDecoration: "none" }}>
              Explore Projects
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#experience" className="btn-outline" style={{ textDecoration: "none" }}>
              View Experience
            </a>
            <a href="#contact" className="btn-outline" style={{ textDecoration: "none" }}>
              Contact Me
            </a>
          </div>
        </div>

        {/* Right: 3D Holographic Visual / Photo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            perspective: "1000px",
          }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotateY: 15 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            whileHover={{ rotateY: 10, rotateX: -5, scale: 1.02 }}
            style={{
              position: "relative",
              width: "340px",
              height: "460px",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 20px 50px rgba(0,229,255,0.15), 0 0 0 1px rgba(0,229,255,0.2)",
              transformStyle: "preserve-3d",
            }}
          >
            {/* Image Overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, transparent 50%, var(--bg-primary) 100%)",
                zIndex: 1,
              }}
            />
            {/* Tech scanning line effect */}
            <motion.div
              animate={{ y: ["0%", "100%", "0%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "2px",
                background: "linear-gradient(90deg, transparent, rgba(0,229,255,0.8), transparent)",
                boxShadow: "0 0 10px rgba(0,229,255,0.5)",
                zIndex: 2,
              }}
            />
            <img 
              src="/images/IEEE_img.jpg" 
              alt="Rishita Prajapati"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                maskImage: "radial-gradient(circle at center, black 40%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 100%)",
              }}
            />
            {/* End Image */}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-secondary)",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            color: "var(--text-muted)",
          }}
        >
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "30px",
            background:
              "linear-gradient(to bottom, var(--accent-cyan), transparent)",
          }}
        />
      </motion.div>

      {/* Responsive Styles */}
      <style jsx>{`
        @media (max-width: 968px) {
          .container {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .container > div:last-child {
            display: none !important;
          }
          .container > div:first-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
}
