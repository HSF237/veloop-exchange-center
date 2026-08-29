import { motion } from "framer-motion";
import { HeroPortal } from "./visuals/RewardVisuals";
import BalanceOverview from "./BalanceOverview";
import styles from "./ExchangeHero.module.css";

export default function ExchangeHero({ gems, ves }) {
  return (
    <motion.section
      className={styles.hero}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Exchange Center overview"
    >
      <div className={styles.grid}>
        <div className={styles.copy}>
          <h1 className={styles.title}>Exchange Center</h1>
          <p className={styles.subtitle}>Turn Your Earned Gems into VEs</p>
          <p className={styles.description}>
            Convert your eligible Gems into VEs and continue your reward journey.
          </p>
          <div className={styles.balances}>
            <BalanceOverview gems={gems} ves={ves} />
          </div>
        </div>

        <div className={styles.artwork}>
          <HeroPortal />
        </div>
      </div>
    </motion.section>
  );
}
