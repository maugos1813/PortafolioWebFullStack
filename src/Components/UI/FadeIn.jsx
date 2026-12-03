import { motion } from "framer-motion";

const MotionDiv = motion.div;

// Aparición corta y sutil: el contenido se muestra en cuanto asoma en pantalla,
// sin dejar huecos vacíos mientras se hace scroll.
export function FadeIn({ children, delay = 0, className }) {
  return (
    <MotionDiv
      className={className}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.35, delay: Math.min(delay, 0.15), ease: "easeOut" }}
    >
      {children}
    </MotionDiv>
  );
}
