"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CropperModal from "./CropperModal";

gsap.registerPlugin(ScrollTrigger);

const activities = [
  { src: "/images/activities/20251212_141845.jpg" },
  { src: "/images/activities/IMG-20240824-WA0162.jpg" },
  { src: "/images/activities/IMG_20250712_145725.jpg" },
  { src: "/images/activities/PXL_20260425_094949335.MP (1).jpg" },
  { src: "/images/activities/WhatsApp Image 2026-05-17 at 1.09.39 AM (1).jpeg" },
  { src: "/images/activities/WhatsApp Image 2026-05-17 at 1.09.39 AM.jpeg" },
  { src: "/images/activities/WhatsApp Image 2026-05-17 at 1.10.52 AM (1).jpeg" },
  { src: "/images/activities/WhatsApp Image 2026-05-17 at 1.10.52 AM.jpeg" },
  { src: "/images/activities/WhatsApp Image 2026-05-17 at 1.10.53 AM.jpeg" },
  { src: "/images/activities/WhatsApp Image 2026-05-17 at 1.10.54 AM.jpeg" },
  { src: "/images/activities/WhatsApp Image 2026-05-17 at 1.10.55 AM (2).jpeg" },
  { src: "/images/activities/WhatsApp Image 2026-05-17 at 1.10.55 AM (3).jpeg" },
  { src: "/images/activities/WhatsApp Image 2026-05-17 at 1.14.02 AM (1).jpeg" },
  { src: "/images/activities/WhatsApp Image 2026-05-17 at 1.14.02 AM.jpeg" },
  { src: "/images/activities/WhatsApp Image 2026-05-17 at 1.14.03 AM (1).jpeg" },
  { src: "/images/activities/WhatsApp Image 2026-05-17 at 1.14.03 AM (2).jpeg" },
];

export default function Activities() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [selectedImg, setSelectedImg] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [editImg, setEditImg] = useState(null);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("admin") === "true") {
        setIsAdmin(true);
      }
    }
  }, []);

  const handleSaveCropped = async (blob) => {
    if (editIndex === null) return;
    const filename = activities[editIndex].src.split("/").pop();

    const formData = new FormData();
    formData.append("file", blob);
    formData.append("filename", filename);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        alert("Image replaced successfully! Refreshing...");
        window.location.reload();
      } else {
        alert("Failed to replace image.");
      }
    } catch (e) {
      console.error(e);
      alert("Error replacing image.");
    }
  };

  useEffect(() => {
    if (!sectionRef.current) return;
    
    const items = sectionRef.current.querySelectorAll(".gallery-item");
    
    gsap.fromTo(
      items,
      { y: 50, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.05,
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
      id="activities"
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
        <source src="/videos/my_activities.mp4" type="video/mp4" />
      </video>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-overlay-light) 50%, var(--bg-primary) 100%)",
          zIndex: 1,
        }}
      />
      
      {/* Ambient Glow */}
      <div
        className="ambient-glow"
        style={{
          width: "600px",
          height: "600px",
          background: "var(--accent-purple)",
          top: "30%",
          right: "-10%",
          opacity: 0.05,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <motion.div
          className="section-header"
          style={{ textAlign: "center" }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label">// ACTIVITIES & ENGAGEMENT</span>
          <h2 className="heading-lg">
            Community <span className="gradient-text">Impact</span>
          </h2>
          <p className="body-lg" style={{ marginTop: "12px", maxWidth: "600px", margin: "12px auto 0" }}>
            Moments from tech events, leadership sessions, and collaborative initiatives driving innovation.
          </p>
        </motion.div>

        {/* Infinite Scrolling Marquees */}
        <div
          style={{
            width: "100vw",
            position: "relative",
            left: "50%",
            right: "50%",
            marginLeft: "-50vw",
            marginRight: "-50vw",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            padding: "20px 0",
          }}
        >
          {/* Row 1 */}
          <div className="marquee-container" style={{ overflow: "hidden", width: "100%" }}>
            <div className="marquee-track">
              {/* Copy 1 */}
              <div style={{ display: "flex", gap: "24px", paddingRight: "24px" }}>
                {activities.slice(0, 8).map((item, i) => (
                  <div
                    key={`r1-1-${i}`}
                    className="gallery-item glass-card"
                    style={{
                      position: "relative",
                      width: "280px",
                      height: "280px",
                      borderRadius: "16px",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <div 
                      className="img-overlay"
                      onClick={() => setSelectedImg(item.src)}
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)",
                        zIndex: 1,
                        opacity: 0,
                        cursor: "pointer",
                        transition: "opacity 0.3s ease",
                      }}
                    />
                    <img
                      src={item.src}
                      alt={`Activity ${i+1}`}
                      onClick={() => !isAdmin && setSelectedImg(item.src)}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        cursor: isAdmin ? "default" : "pointer",
                        transition: "transform 0.5s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.08)";
                        e.currentTarget.previousSibling.style.opacity = "1";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.previousSibling.style.opacity = "0";
                      }}
                    />
                  </div>
                ))}
              </div>
              {/* Copy 2 */}
              <div style={{ display: "flex", gap: "24px", paddingRight: "24px" }}>
                {activities.slice(0, 8).map((item, i) => (
                  <div
                    key={`r1-2-${i}`}
                    className="gallery-item glass-card"
                    style={{
                      position: "relative",
                      width: "280px",
                      height: "280px",
                      borderRadius: "16px",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <div 
                      className="img-overlay"
                      onClick={() => setSelectedImg(item.src)}
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)",
                        zIndex: 1,
                        opacity: 0,
                        cursor: "pointer",
                        transition: "opacity 0.3s ease",
                      }}
                    />
                    <img
                      src={item.src}
                      alt={`Activity ${i+1}`}
                      onClick={() => !isAdmin && setSelectedImg(item.src)}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        cursor: isAdmin ? "default" : "pointer",
                        transition: "transform 0.5s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.08)";
                        e.currentTarget.previousSibling.style.opacity = "1";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.previousSibling.style.opacity = "0";
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2 (Reverse) */}
          <div className="marquee-container" style={{ overflow: "hidden", width: "100%" }}>
            <div className="marquee-track reverse">
              {/* Copy 1 */}
              <div style={{ display: "flex", gap: "24px", paddingRight: "24px" }}>
                {activities.slice(8, 16).map((item, i) => (
                  <div
                    key={`r2-1-${i}`}
                    className="gallery-item glass-card"
                    style={{
                      position: "relative",
                      width: "280px",
                      height: "280px",
                      borderRadius: "16px",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <div 
                      className="img-overlay"
                      onClick={() => setSelectedImg(item.src)}
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)",
                        zIndex: 1,
                        opacity: 0,
                        cursor: "pointer",
                        transition: "opacity 0.3s ease",
                      }}
                    />
                    <img
                      src={item.src}
                      alt={`Activity ${i+1}`}
                      onClick={() => !isAdmin && setSelectedImg(item.src)}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        cursor: isAdmin ? "default" : "pointer",
                        transition: "transform 0.5s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.08)";
                        e.currentTarget.previousSibling.style.opacity = "1";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.previousSibling.style.opacity = "0";
                      }}
                    />
                  </div>
                ))}
              </div>
              {/* Copy 2 */}
              <div style={{ display: "flex", gap: "24px", paddingRight: "24px" }}>
                {activities.slice(8, 16).map((item, i) => (
                  <div
                    key={`r2-2-${i}`}
                    className="gallery-item glass-card"
                    style={{
                      position: "relative",
                      width: "280px",
                      height: "280px",
                      borderRadius: "16px",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <div 
                      className="img-overlay"
                      onClick={() => setSelectedImg(item.src)}
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)",
                        zIndex: 1,
                        opacity: 0,
                        cursor: "pointer",
                        transition: "opacity 0.3s ease",
                      }}
                    />
                    <img
                      src={item.src}
                      alt={`Activity ${i+1}`}
                      onClick={() => !isAdmin && setSelectedImg(item.src)}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        cursor: isAdmin ? "default" : "pointer",
                        transition: "transform 0.5s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.08)";
                        e.currentTarget.previousSibling.style.opacity = "1";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.previousSibling.style.opacity = "0";
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImg(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(0,0,0,0.9)",
            backdropFilter: "blur(10px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px",
            cursor: "zoom-out",
          }}
        >
          <motion.img
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            src={selectedImg}
            alt="Enlarged activity"
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
              borderRadius: "12px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            }}
          />
        </motion.div>
      )}

      {editImg && (
        <CropperModal
          imageSrc={editImg}
          onClose={() => {
            setEditImg(null);
            setEditIndex(null);
          }}
          onSave={handleSaveCropped}
        />
      )}

      <div className="divider-line" style={{ marginTop: "80px" }} />
      
      <style jsx>{`
        .marquee-track {
          display: flex;
          width: max-content;
          gap: 24px;
          padding: 0 12px;
          animation: scroll-left 35s linear infinite;
        }
        .marquee-track.reverse {
          animation: scroll-right 40s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .gallery-item img {
          transition: transform 0.4s ease;
        }
      `}</style>
    </section>
  );
}
