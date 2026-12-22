import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const formatDate = (year, month, day) => {
  const mm = String(month + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
};

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const fieldMotion = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
};

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [date, setDate] = useState("");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());
  const pickerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setIsCalendarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const firstDayOfMonth = new Date(calendarYear, calendarMonth, 1).getDay();
  const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();

  const handleSelectDate = (day) => {
    setDate(formatDate(calendarYear, calendarMonth, day));
    setIsCalendarOpen(false);
  };

  const changeMonth = (direction) => {
    const next = new Date(calendarYear, calendarMonth + direction, 1);
    setCalendarMonth(next.getMonth());
    setCalendarYear(next.getFullYear());
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = `Contact request from ${name || "visitor"}`;
    const body = `Name: ${name}\nEmail: ${email}\nPreferred date: ${date}\n\nMessage:\n${message}`;
    window.location.href = `mailto:raunak.gaggar@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="contact-shell">
      <motion.header
        className="contact-intro"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <p className="section-kicker"><span></span> Get in touch</p>
          <h1>Let&apos;s start a <em>conversation.</em></h1>
        </div>
        <p className="contact-intro-copy">
          Share a few details about what you need. We&apos;ll be in touch to discuss the next steps.
        </p>
      </motion.header>

      <div className="contact-grid">
        <motion.section
          className="contact-card contact-form-card"
          initial={{ opacity: 0, x: -22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="contact-card-heading">
            <span className="contact-card-index">01 <i></i> INQUIRY</span>
            <h2>How can we help?</h2>
            <p>Send us a note and choose a preferred date to connect.</p>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="contact-form"
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.075, delayChildren: 0.18 } } }}
          >
            <div className="contact-form-row">
              <motion.div className="contact-field" variants={fieldMotion}>
                <label htmlFor="name">Full name</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  autoComplete="name"
                  placeholder="Your name"
                />
              </motion.div>
              <motion.div className="contact-field" variants={fieldMotion}>
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </motion.div>
            </div>

            <motion.div className="contact-field contact-message-field" variants={fieldMotion}>
              <label htmlFor="message">How can we help?</label>
              <textarea
                id="message"
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
                placeholder="Tell us a little about your matter"
              />
            </motion.div>

            <motion.div className="contact-field contact-date-field" variants={fieldMotion} ref={pickerRef}>
              <label htmlFor="date">Preferred date</label>
              <button
                id="date"
                type="button"
                className={`contact-date-trigger${date ? " has-date" : ""}`}
                onClick={() => setIsCalendarOpen((open) => !open)}
                aria-expanded={isCalendarOpen}
                aria-haspopup="dialog"
              >
                <span>{date || "Choose a date"}</span>
                <span className="contact-calendar-icon" aria-hidden="true">▦</span>
              </button>

              <AnimatePresence>
                {isCalendarOpen && (
                  <motion.div
                    className="contact-calendar"
                    role="dialog"
                    aria-label="Choose a preferred date"
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                  >
                    <div className="contact-calendar-heading">
                      <button type="button" onClick={() => changeMonth(-1)} aria-label="Previous month">←</button>
                      <strong>{monthNames[calendarMonth]} {calendarYear}</strong>
                      <button type="button" onClick={() => changeMonth(1)} aria-label="Next month">→</button>
                    </div>
                    <div className="contact-calendar-grid contact-calendar-weekdays">
                      {dayNames.map((day) => <span key={day}>{day}</span>)}
                    </div>
                    <div className="contact-calendar-grid">
                      {Array.from({ length: firstDayOfMonth }).map((_, index) => (
                        <span className="contact-calendar-empty" key={`blank-${index}`} />
                      ))}
                      {Array.from({ length: daysInMonth }).map((_, index) => {
                        const day = index + 1;
                        const selected = date === formatDate(calendarYear, calendarMonth, day);
                        return (
                          <button
                            key={day}
                            type="button"
                            className={selected ? "is-selected" : ""}
                            onClick={() => handleSelectDate(day)}
                            aria-pressed={selected}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.button
              type="submit"
              className="contact-submit"
              variants={fieldMotion}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Send message</span>
              <span className="contact-submit-arrow" aria-hidden="true">↗</span>
            </motion.button>
          </motion.form>
        </motion.section>

        <motion.aside
          className="contact-card contact-location-card"
          initial={{ opacity: 0, x: 22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="contact-card-heading">
            <span className="contact-card-index">02 <i></i> VISIT</span>
            <h2>Our office</h2>
            <p>Find us in the heart of Nagpur.</p>
          </div>
          <div className="contact-address">
            <div>
              <strong>Anurag Bavaria &amp; Co.</strong>
              <p>Mangalam Shradha, Residency Road<br />Nagpur, Maharashtra, India</p>
            </div>
            <a
              href="https://www.google.com/maps?q=21.142015380535764,79.09871447525974&z=17"
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps <span aria-hidden="true">↗</span>
            </a>
          </div>
          <motion.div
            className="contact-map"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
          >
            <iframe
              title="Google Maps location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.2608400714826!2d79.09871447525974!3d21.142015380535764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0b71dbda8e7%3A0xde1b210d26fa5f21!2sMangalam%20Shradha!5e0!3m2!1sen!2sin!4v1782658265010!5m2!1sen!2sus"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </motion.aside>
      </div>
    </section>
  );
}