"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  {
    type: "role",
    title: "Chairperson",
    org: "Silver Oak University IEEE Signal Processing Society Student Branch Chapter",
    description:
      "Leading technical initiatives and fostering a community of signal processing enthusiasts. Organizing workshops, seminars, and collaborative projects.",
    icon: "📡",
    color: "var(--accent-purple)",
  },
  {
    type: "role",
    title: "Core Team",
    org: "AWS Builder Group at Silver Oak University",
    description:
      "Promoting cloud adoption and organizing AWS-focused technical events. Guiding peers in building scalable solutions on the cloud.",
    icon: "☁️",
    color: "#ff9900",
  },
  {
    type: "role",
    title: "Vice Chairperson",
    org: "IEEE Computer Society — Silver Oak University",
    description:
      "Leading coordination of technical and non-technical activities for the student branch. Strengthening leadership, communication and organizational skills while ensuring documentation and team processes are maintained systematically. Supporting peers in developing technical projects and fostering a culture of continuous learning.",
    icon: "🏛️",
    color: "var(--accent-cyan)",
  },
  {
    type: "role",
    title: "Content Team Co-Lead",
    org: "GDG On Campus — Silver Oak University",
    description:
      "Producing technical and non-technical content to support academic and community initiatives. Collaborating with cross-functional teams for smooth planning and execution. Enhanced skills in technical writing, presentation and community engagement.",
    icon: "🌐",
    color: "var(--accent-blue)",
  },
  {
    type: "work",
    title: "Summer Intern",
    org: "Sahana System Ltd.",
    description:
      "Gained hands-on exposure to cloud computing concepts and deployment models. Contributed to real-world project workflows, enhancing practical understanding of IT systems. Strengthened skills in team collaboration, problem-solving and technical execution.",
    icon: "☁️",
    color: "var(--accent-purple)",
  },
  {
    type: "achievement",
    title: "Global Ambassador — WIE Day Celebration",
    org: "IEEE Women in Engineering",
    description:
      "Selected as Global Ambassador for WIE Day Celebration, representing the community at an international level.",
    icon: "🌍",
    color: "#e040fb",
  },
  {
    type: "achievement",
    title: "Smart India Hackathon Participant",
    org: "Government of India",
    description:
      "Participated in the Smart India Hackathon, contributing to the development of a machine learning model for disaster management solutions.",
    icon: "🏆",
    color: "var(--accent-cyan)",
  },
  {
    type: "achievement",
    title: "Microsoft AI Course Certified",
    org: "Microsoft",
    description:
      "Successfully completed the Microsoft AI Course, gaining skills in machine learning, neural networks and AI applications.",
    icon: "📜",
    color: "var(--accent-blue)",
  },
  {
    type: "achievement",
    title: "Technical Blog Author",
    org: "Self-Published",
    description:
      "Authored technical blogs to share insights on emerging technologies and practical applications in AI and Machine Learning.",
    icon: "✍️",
    color: "var(--accent-purple)",
  },
];

export default function Experience() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!sectionRef.current) return;

    const items = sectionRef.current.querySelectorAll(".timeline-card");

    gsap.fromTo(
      items,
      { y: 50, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <section
      id="experience"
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
          opacity: 0.35,
          zIndex: 0,
        }}
      >
        <source src="/videos/experience_page.mp4" type="video/mp4" />
      </video>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-overlay-light) 50%, var(--bg-primary) 100%)",
          zIndex: 1,
        }}
      />
      
      {/* Ambient */}
      <div
        className="ambient-glow"
        style={{
          width: "600px",
          height: "600px",
          background: "var(--accent-blue)",
          top: "10%",
          left: "-10%",
          opacity: 0.08,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center" }}
        >
          <span className="label">// EXPERIENCE & ACHIEVEMENTS</span>
          <h2 className="heading-lg">
            System <span className="gradient-text">Log</span>
          </h2>
          <p className="body-lg" style={{ marginTop: "12px", maxWidth: "600px", margin: "12px auto 0" }}>
            Leadership, impact, and milestones across tech communities and industry.
          </p>
        </motion.div>

        {/* Masonry/Grid Layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "24px",
            perspective: "1000px",
          }}
        >
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              className="timeline-card glass-card"
              whileHover={{ scale: 1.03, rotateX: 2, rotateY: -2 }}
              style={{
                opacity: 0,
                padding: "32px",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                borderTop: `4px solid ${item.color}`,
              }}
            >
              {/* Type badge */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    background: `${item.color}15`,
                    padding: "6px 12px",
                    borderRadius: "20px",
                  }}
                >
                  <span style={{ fontSize: "1.1rem" }}>{item.icon}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-secondary)",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: item.color,
                    }}
                  >
                    {item.type}
                  </span>
                </div>
              </div>

              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  marginBottom: "8px",
                  color: "var(--text-primary)",
                  lineHeight: 1.3,
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-secondary)",
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  marginBottom: "16px",
                  fontWeight: 500,
                }}
              >
                {item.org}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-secondary)",
                  fontSize: "0.9rem",
                  lineHeight: 1.6,
                  color: "var(--text-secondary)",
                  flexGrow: 1,
                }}
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="divider-line" style={{ marginTop: "80px" }} />
    </section>
  );
}
