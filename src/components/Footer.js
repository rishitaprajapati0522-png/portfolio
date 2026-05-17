"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Footer() {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, margin: "-50px" });

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      style={{
        position: "relative",
        padding: "60px 0 20px",
        overflow: "hidden",
        borderTop: "1px solid var(--glass-border-light)",
        background: "var(--bg-primary)",
      }}
    >
      {/* Dynamic Background Elements */}
      <motion.div
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at top center, var(--glass-light) 0%, transparent 60%)",
          zIndex: 1,
        }}
      />
      <div
        className="ambient-glow"
        style={{
          width: "100%",
          maxWidth: "800px",
          height: "200px",
          background: "linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))",
          top: "-100px",
          left: "50%",
          transform: "translateX(-50%)",
          opacity: 0.08,
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center" }}>
        
        {/* Massive Typography CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ textAlign: "center", marginBottom: "40px", width: "100%" }}
        >
          <span
            style={{
              fontFamily: "var(--font-secondary)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.2em",
              color: "var(--accent-cyan)",
              display: "block",
              marginBottom: "12px",
            }}
          >
            // READY TO INNOVATE
          </span>
          <h2
            className="massive-text"
            style={{
              fontFamily: "var(--font-primary)",
              fontSize: "clamp(2rem, 5vw, 4rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              margin: 0,
              textTransform: "uppercase",
              background: "linear-gradient(135deg, var(--text-primary) 0%, var(--text-secondary) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Let's Build The
            <br />
            <span style={{ 
              background: "linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))", 
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>Future</span>
          </h2>
        </motion.div>

        {/* Action Buttons & Links */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            display: "flex",
            gap: "24px",
            marginBottom: "40px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {['LinkedIn', 'GitHub', 'Email'].map((platform, index) => (
            <a
              key={platform}
              href={
                platform === 'Email' ? 'mailto:prajapatirishita220505@gmail.com' :
                platform === 'LinkedIn' ? 'https://linkedin.com/' : 'https://github.com/'
              }
              target={platform !== 'Email' ? "_blank" : undefined}
              rel={platform !== 'Email' ? "noopener noreferrer" : undefined}
              className="glass-card footer-link"
              style={{
                padding: "16px 32px",
                borderRadius: "100px",
                fontFamily: "var(--font-secondary)",
                fontSize: "0.9rem",
                fontWeight: 500,
                letterSpacing: "0.1em",
                color: "var(--text-primary)",
                textDecoration: "none",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "var(--glass-light)",
                border: "1px solid var(--glass-border-light)",
              }}
            >
              {platform}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          ))}
        </motion.div>

        {/* Divider */}
        <div
          style={{
            width: "100%",
            height: "1px",
            background: "linear-gradient(90deg, transparent, var(--glass-border-light), transparent)",
            marginBottom: "30px",
          }}
        />

        {/* Bottom Bar */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img
              src="/images/logo.png"
              alt="Logo"
              style={{ width: "32px", height: "32px", filter: "drop-shadow(0 0 10px rgba(0,229,255,0.3))" }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: "var(--font-secondary)", fontSize: "0.8rem", fontWeight: 600, color: "var(--text-primary)" }}>
                Rishita Prajapati
              </span>
              <span style={{ fontFamily: "var(--font-secondary)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.05em" }}>
                AI & ML SPECIALIST
              </span>
            </div>
          </div>

          <span
            style={{
              fontFamily: "var(--font-secondary)",
              fontSize: "0.75rem",
              color: "var(--text-muted)",
            }}
          >
            © {new Date().getFullYear()} All rights reserved.
          </span>

          <button
            onClick={handleScrollTop}
            className="scroll-top-btn"
            style={{
              background: "transparent",
              border: "none",
              color: "var(--text-secondary)",
              fontFamily: "var(--font-secondary)",
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
              transition: "color 0.3s ease",
            }}
          >
            BACK TO TOP
            <div
              className="scroll-icon-wrap"
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                border: "1px solid var(--glass-border-light)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      <style jsx>{`
        .footer-link:hover {
          background: rgba(0, 229, 255, 0.05) !important;
          border-color: rgba(0, 229, 255, 0.3) !important;
          color: var(--accent-cyan) !important;
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0, 229, 255, 0.1);
        }
        .footer-link svg {
          transition: transform 0.3s ease;
        }
        .footer-link:hover svg {
          transform: translateX(4px) translateY(-4px) rotate(-45deg);
        }
        .scroll-top-btn:hover {
          color: var(--accent-cyan) !important;
        }
        .scroll-top-btn:hover .scroll-icon-wrap {
          border-color: var(--accent-cyan) !important;
          background: rgba(0, 229, 255, 0.05);
          transform: translateY(-3px);
        }
      `}</style>
    </footer>
  );
}
