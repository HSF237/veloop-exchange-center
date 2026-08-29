import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import styles from "./ExchangeLoader.module.css";

export default function ExchangeLoader() {
  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <motion.div
        className={styles.iconWrap}
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      >
        <Sparkles size={30} aria-hidden="true" />
      </motion.div>
      <p className={styles.text}>Preparing your reward conversions...</p>
    </div>
  );
}
