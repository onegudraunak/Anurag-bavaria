import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import founderImage from "../../assets/Founder_img.jpg";

export default function About() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 96]);
  return (
    <motion.section ref={sectionRef} className="about-hero" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } } }}>
      <div className="hero-grid" aria-hidden="true"></div>
      <motion.div className="about-copy" variants={{ hidden: { opacity: 0, x: -28 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}>
        <p className="section-kicker"><span></span>About</p>
        <h1>About</h1>
        <div className="about-text">
          <p className="about-lead">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
            posuere erat a ante, pulvinar convallis nulla nec, efficitur purus.
          </p>
          <p>
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Rhoncus dolor purus non enim praesent elementum facilisis leo vel.
          </p>
          <p>
            Enim facilisis gravida neque convallis a cras semper auctor neque
            vitae. Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            Saepe magni culpa dolores nisi eius deserunt numquam maiores ad totam
            tempore assumenda, aliquam atque molestias error possimus fugiat, ex
            expedita nam.
          </p>
        </div>
      </motion.div>
      <motion.div className="hero-visual" variants={{ hidden: { opacity: 0, scale: 0.92, y: 20 }, show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}>
        <div className="hero-orbit" aria-hidden="true"></div>
        <div className="hero-slice" aria-hidden="true"></div>
        <motion.figure className="about-portrait" style={{ y: portraitY }}><img src={founderImage} alt="Founder" /></motion.figure>
      </motion.div>
    </motion.section>
  );
}

