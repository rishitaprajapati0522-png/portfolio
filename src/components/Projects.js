"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "FashionNudge",
    subtitle: "Multimodal AI Fashion Assistant",
    description:
      "Building a multimodal recommendation system using image understanding and contextual intelligence for personalized outfit suggestions. Vision–language integration, feature extraction, and user-centric AI decision pipelines.",
    tech: ["Python", "Deep Learning", "Computer Vision", "Recommendation Systems"],
    status: "In Progress",
    period: "Ongoing",
    github: "#",
    color: "var(--accent-purple)",
    image: "/images/projects/fashion.png",
  },
  {
    title: "Cursor Controller",
    subtitle: "Hand Gesture Recognition System",
    description:
      "Built a hand gesture recognition system to control the mouse cursor without physical devices. Real-time image processing, gesture tracking, and human-computer interaction.",
    tech: ["Python", "OpenCV", "Mediapipe"],
    status: "Completed",
    period: "Jun – Jul 2025",
    github: "#",
    color: "var(--accent-cyan)",
    image: "/images/projects/cursor.png",
  },
  {
    title: "Face Recognition System",
    subtitle: "Computer Vision Authentication",
    description:
      "Computer vision system to detect and recognize human faces for authentication purposes. Image processing, feature extraction, and classification algorithms.",
    tech: ["Python", "OpenCV", "NumPy"],
    status: "Completed",
    period: "Jan – Feb 2025",
    github: "#",
    color: "#00e5ff",
    image: "/images/projects/face.png",
  },
  {
    title: "Speech Recognition App",
    subtitle: "Hands-Free Voice Interface",
    description:
      "Speech-to-text application enabling hands-free interaction and accessibility. Audio data handling and Natural Language Processing integration.",
    tech: ["Python", "Google Speech API", "SpeechRecognition"],
    status: "Completed",
    period: "Feb – Mar 2025",
    github: "#",
    color: "var(--accent-blue)",
    image: "/images/projects/speech.png",
  },
  {
    title: "Price Prediction Model",
    subtitle: "ML-Powered Forecasting",
    description:
      "Machine learning model to predict prices based on historical data and influencing features. Regression analysis, data preprocessing, and model evaluation.",
    tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    status: "Completed",
    period: "Mar – Apr 2025",
    github: "#",
    color: "var(--accent-purple)",
    image: "/images/projects/price.png",
  },
  {
    title: "Weather Forecasting",
    subtitle: "Climate Prediction System",
    description:
      "Forecasting system to predict weather conditions using historical climate datasets. Time series analysis, data visualization, and applied machine learning.",
    tech: ["Python", "Scikit-learn", "Pandas", "Statsmodels"],
    status: "Completed",
    period: "Mar – Apr 2025",
    github: "#",
    color: "#2979ff",
    image: "/images/projects/weather.png",
  },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll(".project-card");

    gsap.fromTo(
      cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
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
      id="projects"
      ref={sectionRef}
      className="section"
      style={{ position: "relative" }}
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
        <source src="/videos/ani_1.mp4" type="video/mp4" />
      </video>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-overlay-dark) 20%, var(--bg-overlay-dark) 80%, var(--bg-primary) 100%)",
          zIndex: 0,
        }}
      />

      {/* Ambient */}
      <div
        className="ambient-glow"
        style={{
          width: "500px",
          height: "500px",
          background: "var(--accent-cyan)",
          top: "30%",
          right: "-15%",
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
          <span className="label">// PROJECTS</span>
          <h2 className="heading-lg">
            Built with <span className="gradient-text">Intelligence</span>
          </h2>
          <p className="body-lg" style={{ marginTop: "12px" }}>
            Real-world AI & ML projects — from computer vision to predictive
            analytics.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
            gap: "24px",
          }}
        >
          {projects.map((project, i) => (
            <div
              key={i}
              className="project-card"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                opacity: 0,
                position: "relative",
                padding: "0",
                background:
                  hoveredIndex === i
                    ? "var(--glass-bg)"
                    : "var(--glass-light)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: `1px solid ${
                  hoveredIndex === i
                    ? "rgba(0, 229, 255, 0.12)"
                    : "var(--glass-border-light)"
                }`,
                borderRadius: "20px",
                cursor: "pointer",
                transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                transform:
                  hoveredIndex === i ? "translateY(-6px)" : "translateY(0)",
                boxShadow:
                  hoveredIndex === i
                    ? "0 20px 60px rgba(0,0,0,0.3), 0 0 30px rgba(0,229,255,0.05)"
                    : "none",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column"
              }}
            >
              {/* Cover Image */}
              <div
                style={{
                  width: "100%",
                  height: "220px",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <img 
                  src={project.image} 
                  alt={project.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                    transform: hoveredIndex === i ? "scale(1.08)" : "scale(1)",
                  }}
                />
                <div 
                  style={{ 
                    position: "absolute", 
                    inset: 0, 
                    background: "linear-gradient(180deg, transparent 40%, rgba(15,15,36,1) 100%)",
                    zIndex: 1
                  }} 
                />
                {/* Top accent line */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "0",
                    right: "0",
                    height: "2px",
                    background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
                    opacity: hoveredIndex === i ? 0.8 : 0.3,
                    transition: "opacity 0.4s ease",
                    zIndex: 2
                  }}
                />
              </div>

              {/* Content Container */}
              <div style={{ padding: "0 32px 36px 32px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                {/* Period & Status */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px",
                    marginTop: "-10px",
                    position: "relative",
                    zIndex: 2
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-secondary)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.1em",
                      color: "var(--text-muted)",
                    }}
                  >
                    {project.period}
                  </span>
                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: "100px",
                      fontSize: "0.65rem",
                      fontWeight: 500,
                      letterSpacing: "0.08em",
                      fontFamily: "var(--font-secondary)",
                      background:
                        project.status === "In Progress"
                          ? "rgba(124, 77, 255, 0.1)"
                          : "rgba(0, 229, 255, 0.06)",
                      color:
                        project.status === "In Progress"
                          ? "var(--accent-purple)"
                          : "var(--accent-cyan)",
                      border: `1px solid ${
                        project.status === "In Progress"
                          ? "rgba(124, 77, 255, 0.2)"
                          : "rgba(0, 229, 255, 0.1)"
                      }`,
                    }}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: 600,
                    marginBottom: "6px",
                    color: "var(--text-primary)",
                    transition: "color 0.3s",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--text-muted)",
                    marginBottom: "16px",
                    fontFamily: "var(--font-secondary)",
                  }}
                >
                  {project.subtitle}
                </p>

                {/* Description */}
                <p
                  style={{
                    fontSize: "0.875rem",
                    lineHeight: 1.65,
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-secondary)",
                    marginBottom: "24px",
                    flexGrow: 1
                  }}
                >
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                    marginBottom: "20px",
                  }}
                >
                  {project.tech.map((t, j) => (
                    <span
                      key={j}
                      style={{
                        padding: "4px 12px",
                        background: "var(--glass-light)",
                        border: "1px solid var(--glass-border-light)",
                        borderRadius: "6px",
                        fontSize: "0.7rem",
                        color: "var(--text-muted)",
                        fontFamily: "var(--font-secondary)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: "12px" }}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "var(--font-secondary)",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      color: "var(--accent-cyan)",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      transition: "opacity 0.3s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider-line" style={{ marginTop: "80px" }} />

      <style jsx>{`
        @media (max-width: 480px) {
          .project-card {
            padding: 24px 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
