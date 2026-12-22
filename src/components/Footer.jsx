import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer className="site-footer" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55 }}>
      <div className="footer-inner">
        <div className="footer-mark" aria-hidden="true"><span></span><span></span><span></span></div>
        <div className="footer-copy">© 2026 Your Company. Crafted with care and modern design.</div>
      </div>
    </motion.footer>
  );
}

