import About from "./About";
import Practice from "./Practice";
import Industries from "./Industries";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="page-stack home-page">
      <About />
      <Practice />
      <Industries />
    </motion.main>
  );
}