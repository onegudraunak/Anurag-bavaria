import { motion } from "framer-motion";

export default function Founder() {
  return (
    <motion.section className="founder-section" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }}>
      <div className="section-heading"><h2>Founder</h2><span className="heading-ornament" aria-hidden="true"></span></div>
      <div className="founder-layout">
        <div className="founder-monogram" aria-hidden="true">
          <span>ACFR</span>
          <strong>AB</strong>
          <i></i>
        </div>
        <div className="founder-details">
          <h3>Anurag Bavaria</h3>
          <p className="founder-role">Founder @ ACFR</p>
          <p className="founder-intro">
            With a foundation in product design and a passion for digital
            storytelling, Anurag leads the team to create landing pages that are
            both visually striking and strategically built to convert.
          </p>
          <div className="founder-facts">
            <div><h4>Education</h4><p>Behavioural Science Researcher</p></div>
            <div><h4>Experience</h4><p>Over 8 years of experience helping startups and brands launch engaging, conversion-focused digital experiences.</p></div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}