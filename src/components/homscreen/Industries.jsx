import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import startup from "../../assets/startup.jpg";
import AI from "../../assets/AI.jpg";
import fintech from "../../assets/fintech.jpg";
import ecommerce from "../../assets/ecommerce.jpg";
import media from "../../assets/media_entertainment.jpg";
import social from "../../assets/socialmedia.jpg";
import gaming from "../../assets/gaming.jpg";
import venture from "../../assets/venture.jpg";

const cards = [
  { title: "Startups and Emerging Ventures", img: startup },
  { title: "Technolgies, AI and SaaS", img: AI },
  { title: "Fintech and Blockchain", img: fintech },
  { title: "E-Commerce and Consumer Brands", img: ecommerce },
  { title: "Media Entertainment and Content Creators", img: media },
  { title: "Social Media and Digital Platforms", img: social },
  { title: "Gaming and Esports", img: gaming },
  { title: "Venture Capital, Private Equity and Investment Funds", img: venture },
];

export default function Industries() {
  return (
    <section className="content-section industries-section">
      <div className="section-heading"><h2>Industries We Serve</h2><span className="heading-ornament" aria-hidden="true"></span></div>
      <div className="industries-grid">
        {cards.map((card, index) => (
          <motion.article key={card.title} className="industry-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.4, delay: index * 0.045 }} whileHover={{ y: -6 }}>
            <div className="card-image-wrap"><img src={card.img} alt={card.title} /><span className="card-index">{String(index + 1).padStart(2, "0")}</span></div>
            <div className="card-title-row"><h3>{card.title}</h3><span className="card-arrow"><FaArrowRight /></span></div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

