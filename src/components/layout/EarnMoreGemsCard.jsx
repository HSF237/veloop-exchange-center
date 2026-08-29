import { GemIcon } from "../exchange/visuals/RewardVisuals";
import styles from "./EarnMoreGemsCard.module.css";

/**
 * Standalone "Earn More Gems" promo. Lives inside the desktop sidebar rail
 * AND, on mobile, inline in the main scroll (see ExchangeCenter) — extracted
 * to its own component so both placements render the exact same markup
 * instead of duplicating it.
 */
export default function EarnMoreGemsCard({ compact = false }) {
  return (
    <div className={`${styles.promoCard} ${compact ? styles.compact : ""}`}>
      <div className={styles.promoGems} aria-hidden="true">
        <GemIcon color="violet" size={26} className={styles.promoGemA} />
        <GemIcon color="amber" size={20} className={styles.promoGemB} />
        <GemIcon color="blue" size={16} className={styles.promoGemC} />
      </div>
      <h3 className={styles.promoTitle}>Earn More Gems!</h3>
      <p className={styles.promoText}>
        Complete tasks, refer friends and unlock more ways to earn Gems.
      </p>
      <button type="button" className={styles.promoBtn}>
        Explore Now
      </button>
    </div>
  );
}
