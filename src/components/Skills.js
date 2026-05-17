"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    category: "Languages",
    skills: [
      { name: "Python", level: 90 },
      { name: "JavaScript", level: 75 },
      { name: "SQL", level: 70 },
      { name: "HTML/CSS", level: 80 },
    ],
  },
  {
    category: "AI & ML",
    skills: [
      { name: "Scikit-learn", level: 85 },
      { name: "OpenCV", level: 80 },
      { name: "Deep Learning", level: 70 },
      { name: "NLP", level: 75 },
    ],
  },
  {
    category: "Frameworks",
    skills: [
      { name: "Flask", level: 75 },
      { name: "Django", level: 70 },
      { name: "React", level: 65 },
      { name: "Next.js", level: 60 },
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Git", level: 80 },
      { name: "VS Code", level: 90 },
      { name: "Cloud Computing", level: 65 },
      { name: "LLM / RAG", level: 70 },
    ],
  },
];



export default function Skills() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });


  useEffect(() => {
    if (!sectionRef.current) return;

    const groups = sectionRef.current.querySelectorAll(".skill-group");

    gsap.fromTo(
      groups,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section"
      style={{ position: "relative" }}
    >
      {/* Grid background */}
      <div className="grid-bg" />

      {/* Ambient */}
      <div
        className="ambient-glow"
        style={{
          width: "500px",
          height: "500px",
          background: "var(--accent-cyan)",
          top: "40%",
          left: "50%",
          transform: "translateX(-50%)",
          opacity: 0.04,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label">// TECH STACK</span>
          <h2 className="heading-lg">
            Neural <span className="gradient-text">Network</span>
          </h2>
          <p className="body-lg" style={{ marginTop: "12px" }}>
            An interconnected ecosystem of tools, frameworks, and technologies.
          </p>
        </motion.div>



        {/* Professional Skills Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "32px",
            marginTop: "40px",
          }}
        >
          {skillCategories.map((cat, i) => (
            <div
              key={i}
              className="skill-group glass-subtle"
              style={{
                padding: "32px 28px",
                opacity: 0,
              }}
            >
              <span
                className="label"
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  marginBottom: "24px",
                  display: "block",
                  color: "var(--accent-cyan)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase"
                }}
              >
                {cat.category}
              </span>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "16px" }}>
                {cat.skills.map((skill, j) => (
                  <motion.div
                    key={j}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                    transition={{ delay: 0.8 + i * 0.15 + j * 0.08, duration: 0.5, ease: "backOut" }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    style={{
                      padding: "8px 16px",
                      background: "var(--glass-light)",
                      border: "1px solid var(--glass-border-light)",
                      borderRadius: "12px",
                      fontFamily: "var(--font-secondary)",
                      fontSize: "0.85rem",
                      color: "var(--text-primary)",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                      cursor: "default",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(0,229,255,0.3)";
                      e.currentTarget.style.background = "rgba(0,229,255,0.05)";
                      e.currentTarget.style.boxShadow = "0 0 20px rgba(0,229,255,0.15)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--glass-border-light)";
                      e.currentTarget.style.background = "var(--glass-light)";
                      e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
                    }}
                  >
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent-cyan)", boxShadow: "0 0 8px var(--accent-cyan)" }} />
                    {skill.name}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider-line" style={{ marginTop: "80px" }} />
    </section>
  );
}
