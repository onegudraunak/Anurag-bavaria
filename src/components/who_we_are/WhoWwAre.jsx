import { motion } from "framer-motion";
import About from "../homscreen/About";
import Vision from "./Vision";
import Founder from "./Founder";

export default function WhoWeAre() {
  return (
    <motion.main className="page-stack who-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <About />
      <Vision />
      <Founder />
    </motion.main>
  );
}

