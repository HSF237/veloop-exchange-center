import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { ConversionGlyph } from "./visuals/RewardVisuals";
import { formatNumber } from "../../utils/format";
import styles from "./ExchangeCard.module.css";

export default function ExchangeCard({ option, onConvert }) {
  const { title, requiredGems, receiveVEs, description, badge, gemColor, eligible, gemsShort } = option;

  return (
    <motion.article
      className={`${styles.card} ${!eligible ? styles.cardLocked : ""} ${badge ? styles.cardWithBadge : ""}`}
      whileHover={eligible ? { y: -4 } : undefined}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      {badge && <span className={styles.badge}>{badge}</span>}

      <ConversionGlyph gemColor={gemColor} />

      <h3 className={styles.title}>{title}</h3>

      <div className={styles.rateBlock}>
        <span className={styles.gemsAmount}>{requiredGems} Gems</span>
        <ArrowDown size={14} className={styles.rateArrow} aria-hidden="true" />
        <span className={styles.vesAmount}>{formatNumber(receiveVEs)} VEs</span>
      </div>

      <p className={styles.description}>{description}</p>

      {eligible ? (
        <button
          type="button"
          className={`${styles.cta} ${styles[`cta-${gemColor}`]}`}
          onClick={() => onConvert(option.id)}
        >
          Convert Rewards
        </button>
      ) : (
        <div className={styles.lockedState}>
          <p className={styles.lockedText}>
            You need <strong>{gemsShort} more Gems</strong> to unlock this.
          </p>
          <button type="button" className={styles.ctaSecondary}>
            Earn More Gems
          </button>
        </div>
      )}
    </motion.article>
  );
}
