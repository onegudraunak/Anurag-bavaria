import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import corporateAdvisory from "../../assets/corporate_commercial_advisory.jpg";
import funding from "../../assets/funding_advisory.jpg";
import intellectual from "../../assets/intectual.jpg";
import dataPrivacy from "../../assets/dataprivacy.jpg";
import media from "../../assets/media.jpg";
import dispute from "../../assets/dispute.jpg";

const cards = [
  { title: "Corporate and Commercial Advisory", img: corporateAdvisory },
  { title: "Funding and Transactions Advisory", img: funding },
  { title: "Intellecual Property and Brand Protection", img: intellectual },
  { title: "Data Privacy and Regularory Compliance", img: dataPrivacy },
  { title: "Entertainment, Media and Technology", img: media },
  { title: "Despute Resolution", img: dispute },
];

export default function Practice() {
  return (
    <section className="content-section practice-section">
      <div className="section-heading"><h2>Our Practice Areas</h2><span className="heading-ornament" aria-hidden="true"></span></div>
      <div className="practice-grid">
        {cards.map((card, index) => (
          <motion.article key={card.title} className="practice-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -7 }}>
            <div className="card-image-wrap"><img src={card.img} alt={card.title} /><span className="card-index">{String(index + 1).padStart(2, "0")}</span></div>
            <div className="card-title-row"><h3>{card.title}</h3><span className="card-arrow"><FaArrowRight /></span></div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

