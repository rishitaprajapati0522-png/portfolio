"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const socialLinks = [
  {
    label: "GitHub",
    url: "https://github.com/Rishita-Prajapati",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/rishita-prajapati-29015b287/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Email",
    url: "mailto:prajapatirishita220505@gmail.com",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      if (res.ok) {
        setSent(true);
        setFormState({ name: "", email: "", message: "" });
        setTimeout(() => setSent(false), 4000);
      } else {
        alert("Failed to send the message. Please try again or email directly.");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred while sending the message.");
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "16px 20px",
    background: "var(--glass-light)",
    border: "1px solid var(--glass-border-light)",
    borderRadius: "12px",
    color: "var(--text-primary)",
    fontFamily: "var(--font-secondary)",
    fontSize: "0.9rem",
    outline: "none",
    transition: "all 0.3s ease",
  };

  return (
    <section
      id="contact"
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
        <source src="/videos/contact_me.mp4" type="video/mp4" />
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
          background: "var(--accent-cyan)",
          bottom: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          opacity: 0.04,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          className="section-header"
          style={{ textAlign: "center" }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label">// CONTACT</span>
          <h2 className="heading-lg">
            Initialize <span className="gradient-text">Connection</span>
          </h2>
          <p
            className="body-lg"
            style={{ marginTop: "12px", maxWidth: "500px", margin: "12px auto 0" }}
          >
            Ready to collaborate? Send a signal through the network.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          {/* Left: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              <div>
                <label
                  style={{
                    fontFamily: "var(--font-secondary)",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    color: "var(--text-muted)",
                    display: "block",
                    marginBottom: "8px",
                    textTransform: "uppercase",
                  }}
                >
                  Name
                </label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  required
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "rgba(0,229,255,0.2)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--glass-border-light)")
                  }
                />
              </div>
              <div>
                <label
                  style={{
                    fontFamily: "var(--font-secondary)",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    color: "var(--text-muted)",
                    display: "block",
                    marginBottom: "8px",
                    textTransform: "uppercase",
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  placeholder="Enter your email"
                  required
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "rgba(0,229,255,0.2)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--glass-border-light)")
                  }
                />
              </div>
              <div>
                <label
                  style={{
                    fontFamily: "var(--font-secondary)",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    color: "var(--text-muted)",
                    display: "block",
                    marginBottom: "8px",
                    textTransform: "uppercase",
                  }}
                >
                  Message
                </label>
                <textarea
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  placeholder="Your message..."
                  required
                  rows={5}
                  style={{
                    ...inputStyle,
                    resize: "vertical",
                    minHeight: "120px",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "rgba(0,229,255,0.2)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--glass-border-light)")
                  }
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{
                  width: "100%",
                  justifyContent: "center",
                  marginTop: "8px",
                }}
              >
                {sent ? "✓ Signal Sent" : "Transmit Message"}
                {!sent && (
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
                    <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right: Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "32px",
            }}
          >
            {/* Contact Info */}
            <div>
              <span
                className="label"
                style={{
                  marginBottom: "16px",
                  display: "block",
                  color: "var(--text-muted)",
                }}
              >
                DIRECT CHANNELS
              </span>
              <p
                style={{
                  fontFamily: "var(--font-secondary)",
                  fontSize: "0.9rem",
                  lineHeight: 1.7,
                  color: "var(--text-secondary)",
                  marginBottom: "8px",
                }}
              >
                <strong style={{ color: "var(--text-primary)" }}>Email:</strong>{" "}
                prajapatirishita220505@gmail.com
              </p>
              <p
                style={{
                  fontFamily: "var(--font-secondary)",
                  fontSize: "0.9rem",
                  lineHeight: 1.7,
                  color: "var(--text-secondary)",
                }}
              >
                <strong style={{ color: "var(--text-primary)" }}>Phone:</strong>{" "}
                +91 848 884 1112
              </p>
            </div>

            {/* Social Links */}
            <div>
              <span
                className="label"
                style={{
                  marginBottom: "16px",
                  display: "block",
                  color: "var(--text-muted)",
                }}
              >
                NETWORK NODES
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {socialLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target={link.url.startsWith("mailto") ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "14px 20px",
                      background: "var(--glass-light)",
                      border: "1px solid var(--glass-border-light)",
                      borderRadius: "12px",
                      textDecoration: "none",
                      color: "var(--text-secondary)",
                      fontFamily: "var(--font-secondary)",
                      fontSize: "0.85rem",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(0,229,255,0.15)";
                      e.currentTarget.style.color = "var(--accent-cyan)";
                      e.currentTarget.style.background = "rgba(0,229,255,0.03)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor =
                        "var(--glass-border-light)";
                      e.currentTarget.style.color = "var(--text-secondary)";
                      e.currentTarget.style.background =
                        "var(--glass-light)";
                    }}
                  >
                    {link.icon}
                    {link.label}
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ marginLeft: "auto", opacity: 0.4 }}
                    >
                      <path d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
