"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";

const loadingMessages = [
  "INITIALIZING SYSTEM",
  "CONNECTING AI NETWORK",
  "LOADING DIGITAL IDENTITY",
  "ACCESS GRANTED",
];

export default function Preloader({ onComplete }) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const progressRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    // Animate progress bar
    const tl = gsap.timeline();

    // Logo entrance
    tl.fromTo(
      logoRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, ease: "power3.out" }
    );

    // Progress animation
    const progressDuration = 5000;
    const startTime = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / progressDuration) * 100, 100);
      setProgress(newProgress);

      // Update message based on progress
      const msgIdx = Math.min(
        Math.floor((newProgress / 100) * loadingMessages.length),
        loadingMessages.length - 1
      );
      setMessageIndex(msgIdx);

      if (newProgress < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        // Begin exit sequence
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            onComplete();
          }, 1200);
        }, 600);
      }
    };

    requestAnimationFrame(updateProgress);

    return () => {};
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          ref={containerRef}
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--bg-primary)",
            overflow: "hidden",
          }}
        >
          {/* Video Background */}
          <video
            ref={videoRef}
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
              opacity: 0.25,
            }}
          >
            <source src="/videos/initial_page.mp4" type="video/mp4" />
          </video>

          {/* Overlay gradient */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at center, transparent 0%, var(--bg-primary) 70%)",
              zIndex: 1,
            }}
          />

          {/* Scan line effect */}
          <div
            style={{
              position: "absolute",
              width: "100%",
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, rgba(0,229,255,0.3), transparent)",
              animation: "scan-line 3s linear infinite",
              zIndex: 2,
            }}
          />

          {/* Content */}
          <div
            style={{
              position: "relative",
              zIndex: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "48px",
            }}
          >
            {/* Logo */}
            <div ref={logoRef} style={{ opacity: 0 }}>
              <img
                src="/images/logo.png"
                alt="Rishita Prajapati"
                style={{
                  width: "120px",
                  height: "auto",
                  filter: "drop-shadow(0 0 30px rgba(0,229,255,0.2))",
                }}
              />
            </div>

            {/* System Message */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "24px",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={messageIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  style={{
                    fontFamily: "var(--font-secondary)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.3em",
                    color: "var(--accent-cyan)",
                    textAlign: "center",
                  }}
                >
                  {loadingMessages[messageIndex]}
                  <span
                    style={{
                      animation: "pulse-glow 1s ease-in-out infinite",
                      marginLeft: "4px",
                    }}
                  >
                    _
                  </span>
                </motion.div>
              </AnimatePresence>

              {/* Progress Bar */}
              <div
                style={{
                  width: "280px",
                  height: "2px",
                  background: "var(--glass-border-light)",
                  borderRadius: "1px",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <motion.div
                  ref={progressRef}
                  style={{
                    height: "100%",
                    background:
                      "linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))",
                    borderRadius: "1px",
                    width: `${progress}%`,
                    boxShadow: "0 0 20px rgba(0,229,255,0.4)",
                  }}
                />
              </div>

              {/* Progress Percentage */}
              <div
                style={{
                  fontFamily: "var(--font-secondary)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  color: "var(--text-muted)",
                }}
              >
                {Math.floor(progress)}%
              </div>
            </div>

            {/* Decorative corners */}
            <div
              style={{
                position: "absolute",
                top: "-40px",
                left: "-40px",
                width: "20px",
                height: "20px",
                borderTop: "1px solid rgba(0,229,255,0.2)",
                borderLeft: "1px solid rgba(0,229,255,0.2)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "-40px",
                right: "-40px",
                width: "20px",
                height: "20px",
                borderBottom: "1px solid rgba(0,229,255,0.2)",
                borderRight: "1px solid rgba(0,229,255,0.2)",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
