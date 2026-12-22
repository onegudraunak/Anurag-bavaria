import { motion } from "framer-motion";
import Practice from "../homscreen/Practice";

export default function WhatWeDo() {
  return (
    <motion.main className="page-stack what-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <Practice />
    </motion.main>
  );
}

