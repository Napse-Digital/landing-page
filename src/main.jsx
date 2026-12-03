import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { animate, inView } from "motion";
import "./motion.css";

function MotionLayer() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const ambientY = useTransform(scrollYProgress, [0, 1], [0, -22]);

  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion) {
      root.classList.add("motion-reduced");
      return () => root.classList.remove("motion-reduced");
    }

    root.classList.add("motion-ready");
    const targets = document.querySelectorAll("[data-reveal]");
    const stop = inView(
      targets,
      (element) => {
        element.dataset.motionState = "visible";
        const controls = animate(
          element,
          { opacity: 1, y: 0, filter: "blur(0px)" },
          { duration: 0.68, ease: [0.22, 0.7, 0.2, 1] },
        );
        return () => controls.stop();
      },
      { amount: 0.12, margin: "0px 0px -5% 0px" },
    );

    return () => {
      stop();
      root.classList.remove("motion-ready");
    };
  }, [reducedMotion]);

  return (
    <>
      <motion.div className="napse-scroll-progress" style={{ scaleX: reducedMotion ? 0 : progress }} />
      <motion.div className="napse-ambient-drift" style={{ y: reducedMotion ? 0 : ambientY }} />
    </>
  );
}

const root = document.getElementById("napse-motion-root");
if (root) createRoot(root).render(<MotionLayer />);
