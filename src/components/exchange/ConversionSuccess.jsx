import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { formatNumber } from "../../utils/format";
import styles from "./ConversionSuccess.module.css";

export default function ConversionSuccess({ option, onContinue }) {
  return (
    <motion.div
      className={styles.wrap}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.burstWrap} aria-hidden="true">
        <span className={styles.burstRing} />
        <motion.div
          className={styles.checkCircle}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Check size={30} strokeWidth={3} />
        </motion.div>
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className={styles.spark} style={{ "--i": i }} />
        ))}
      </div>

      <h3 className={styles.title}>Conversion Complete</h3>
      <p className={styles.subtitle}>{option.requiredGems} Gems converted</p>
      <p className={styles.result}>+{formatNumber(option.receiveVEs)} VEs added to your balance.</p>

      <button type="button" className={styles.continueBtn} onClick={onContinue}>
        Continue
      </button>
    </motion.div>
  );
}
