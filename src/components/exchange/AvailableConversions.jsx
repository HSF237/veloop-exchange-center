import { motion } from "framer-motion";
import { Info, Crown } from "lucide-react";
import ExchangeCard from "./ExchangeCard";
import EmptyState from "./EmptyState";
import InfoTooltip from "./InfoTooltip";
import gemsTreasureImg from "../../assets/gems-treasure.png";
import styles from "./AvailableConversions.module.css";

export default function AvailableConversions({ options, onConvert }) {
  return (
    <section className={styles.section} aria-labelledby="available-conversions-heading">
      <div className={styles.headingRow}>
        <div>
          <h2 id="available-conversions-heading" className={styles.heading}>
            Available Conversions <InfoTooltip text="Conversion rates are set by VELOOP Rewards and may change." />
          </h2>
          <p className={styles.subheading}>Choose a conversion that works best for you.</p>
        </div>
      </div>

      {options.length === 0 ? (
        <EmptyState />
      ) : (
        <div className={styles.grid}>
          {options.map((option, i) => (
            <motion.div
              key={option.id}
              className={styles.cardWrap}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <ExchangeCard option={option} onConvert={onConvert} />
            </motion.div>
          ))}
        </div>
      )}

      <div className={styles.banner}>
        <Crown size={20} className={styles.bannerIcon} aria-hidden="true" />
        <div className={styles.bannerCopy}>
          <p className={styles.bannerTitle}>The more Gems you have, the better the rewards you unlock!</p>
          <p className={styles.bannerText}>Keep earning and keep growing.</p>
        </div>
        <img src={gemsTreasureImg} alt="" className={styles.bannerArt} draggable={false} />
      </div>
    </section>
  );
}
