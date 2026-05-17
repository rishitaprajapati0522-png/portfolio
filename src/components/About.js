"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    icon: "🎓",
    label: "Education",
    value: "B.Tech Computer Engineering",
    sub: "AI & ML Specialization — Silver Oak University",
  },
  {
    icon: "🏛️",
    label: "IEEE Leadership",
    value: "Chairperson",
    sub: "IEEE Signal Processing Society Student Branch Chapter",
  },
  {
    icon: "☁️",
    label: "AWS Community",
    value: "Core Team Member",
    sub: "AWS Builder Group at Silver Oak University",
  },
  {
    icon: "💼",
    label: "Industry",
    value: "Summer Intern",
    sub: "Sahana System Ltd. — Cloud Computing",
  },
];

const interests = [
  "Deep Learning",
  "Computer Vision",
  "Natural Language Processing",
  "Generative AI",
  "Robotics Research",
  "AI Ethics",
  "Technical Writing",
  "Community Building",
];

export default function About() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll(".about-card");
    const chips = sectionRef.current.querySelectorAll(".interest-chip");

    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      }
    );

    gsap.fromTo(
      chips,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: chips[0]?.parentElement,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section"
      style={{ position: "relative", overflow: "hidden" }}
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
          opacity: 0.4,
          zIndex: 0,
        }}
      >
        <source src="/videos/about.mp4" type="video/mp4" />
      </video>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-overlay-medium) 50%, var(--bg-primary) 100%)",
          zIndex: 1,
        }}
      />
      {/* Ambient */}
      <div
        className="ambient-glow"
        style={{
          width: "500px",
          height: "500px",
          background: "var(--accent-purple)",
          top: "20%",
          left: "-10%",
          opacity: 0.05,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label">// ABOUT</span>
          <h2 className="heading-lg">
            The <span className="gradient-text">Intelligence</span> Behind
            <br />
            the Interface
          </h2>
          <p className="body-lg" style={{ marginTop: "16px" }}>
            A dedicated and passionate individual specializing in Artificial
            Intelligence and Machine Learning, with demonstrated leadership in
            technical initiatives, content strategy, and community engagement.
          </p>
        </motion.div>

        {/* Bio Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{
            maxWidth: "800px",
            marginBottom: "64px",
          }}
        >
          <p
            className="body-lg"
            style={{ marginBottom: "20px", color: "var(--text-secondary)" }}
          >
            Currently pursuing B.Tech in Computer Engineering with a specialization in
            AI & Machine Learning at Silver Oak University, Ahmedabad. Recognized for
            consistent excellence and impactful contributions, with a strong commitment
            to innovation, continuous learning, and technology-driven social impact.
          </p>
          <p className="body-lg" style={{ color: "var(--text-secondary)" }}>
            Selected as Global Ambassador for WIE Day Celebration, representing the
            community at an international level. Currently exploring Deep Learning
            foundations and Robotics research.
          </p>
        </motion.div>

        {/* Highlight Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
            marginBottom: "64px",
          }}
        >
          {highlights.map((item, i) => (
            <div
              key={i}
              className="about-card glass-card"
              style={{
                padding: "32px 28px",
                opacity: 0,
              }}
            >
              <div
                style={{
                  fontSize: "1.5rem",
                  marginBottom: "16px",
                }}
              >
                {item.icon}
              </div>
              <span
                className="label"
                style={{
                  fontSize: "0.65rem",
                  marginBottom: "8px",
                  display: "block",
                  color: "var(--text-muted)",
                }}
              >
                {item.label}
              </span>
              <h3
                style={{
                  fontSize: "1.2rem",
                  fontWeight: 600,
                  marginBottom: "8px",
                  color: "var(--text-primary)",
                }}
              >
                {item.value}
              </h3>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.5,
                }}
              >
                {item.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Interests / Focus Areas */}
        <div>
          <span
            className="label"
            style={{
              marginBottom: "20px",
              display: "block",
            }}
          >
            FOCUS AREAS
          </span>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            {interests.map((interest, i) => (
              <span
                key={i}
                className="interest-chip"
                style={{
                  padding: "10px 20px",
                  background: "var(--glass-light)",
                  border: "1px solid var(--glass-border-light)",
                  borderRadius: "100px",
                  fontFamily: "var(--font-secondary)",
                  fontSize: "0.8rem",
                  color: "var(--text-secondary)",
                  cursor: "default",
                  transition: "all 0.3s ease",
                  opacity: 0,
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = "rgba(0,229,255,0.2)";
                  e.target.style.color = "var(--accent-cyan)";
                  e.target.style.background = "rgba(0,229,255,0.04)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = "var(--glass-border-light)";
                  e.target.style.color = "var(--text-secondary)";
                  e.target.style.background = "var(--glass-light)";
                }}
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="divider-line" style={{ marginTop: "80px" }} />
    </section>
  );
}
