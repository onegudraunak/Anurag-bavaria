import { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const revealSelector = [
  ".page-stack > *",
  ".section-heading",
  ".about-copy",
  ".hero-visual",
  ".practice-card",
  ".industry-card",
  ".vision-label",
  ".vision-copy",
  ".founder-monogram",
  ".founder-details",
  ".insights-heading",
  ".insights-message",
  ".insight-card",
  ".contact-intro",
  ".contact-card",
  ".contact-card-heading",
  ".contact-address",
  ".contact-map",
  ".contact-field",
  ".contact-submit",
  ".site-footer",
].join(",");

export default function ScrollEffects() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const observed = new Set();
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -28px 0px" },
    );

    const observe = (element) => {
      if (observed.has(element)) return;
      observed.add(element);
      element.classList.add("scroll-reveal-target");
      intersectionObserver.observe(element);
    };

    const scan = (node) => {
      if (!(node instanceof Element)) return;
      if (node.matches(revealSelector)) observe(node);
      node.querySelectorAll(revealSelector).forEach(observe);
    };

    const release = (node) => {
      if (!(node instanceof Element)) return;
      const candidates = [];
      if (node.matches(revealSelector)) candidates.push(node);
      candidates.push(...node.querySelectorAll(revealSelector));
      candidates.forEach((element) => {
        intersectionObserver.unobserve(element);
        observed.delete(element);
        element.classList.remove("scroll-reveal-target", "is-in-view");
      });
    };

    scan(document.body);
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach(scan);
        record.removedNodes.forEach(release);
      });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      intersectionObserver.disconnect();
      observed.forEach((element) => element.classList.remove("scroll-reveal-target", "is-in-view"));
    };
  }, []);

  return <motion.div className="page-progress" style={{ scaleX: progress }} aria-hidden="true" />;
}