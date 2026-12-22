import { motion } from "framer-motion";
import Contact from "../homscreen/Contact";

export default function ContactUs() {
  return (
    <motion.main className="page-stack contact-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <Contact />
    </motion.main>
  );
}

