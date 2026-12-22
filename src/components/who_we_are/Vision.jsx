import { motion } from "framer-motion";

export default function Vision() {
  return (
    <motion.section className="vision-section" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }}>
      <div className="vision-label">Vision</div>
      <div className="vision-copy">
        <p>
          We envision a digital world where every brand can move faster, look
          bolder, and connect deeper. Our work is built around clarity,
          creativity, and measurable results — transforming ideas into immersive
          experiences that feel modern and unmistakably human.
        </p>
        <p>
          At our core, we believe smart products should be simple to use and
          beautiful to engage with. That means designing digital solutions that
          are not only visually striking but also intuitive, scalable, and ready
          for the next stage of growth.
        </p>
        <p>
          Whether launching a new service, refining an existing brand, or
          crafting a landing page with personality, our vision is to help you
          create moments that your audience remembers.
        </p>
      </div>
    </motion.section>
  );
}

