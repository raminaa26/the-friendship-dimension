import { motion } from "framer-motion";

interface FlickerTextProps {
  text: string;
  className?: string;
  delay?: number;
}

const FlickerText = ({ text, className = "", delay = 0 }: FlickerTextProps) => {
  return (
    <motion.span
      className={`animate-flicker inline-block ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.5 }}
    >
      {text}
    </motion.span>
  );
};

export default FlickerText;
