import { motion } from "motion/react";
import { QUICK_MSG, waLink } from "../config.js";
import WaIcon from "./WaIcon.jsx";

export default function WaFloat() {
  return (
    <motion.a
      href={waLink(QUICK_MSG)}
      target="_blank"
      rel="noopener"
      className="wa-float"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
    >
      <WaIcon className="" />
    </motion.a>
  );
}
