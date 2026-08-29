import { Check, Loader, X, FileClock } from "lucide-react";
import { GemIcon, CoinIcon } from "./visuals/RewardVisuals";
import { formatDate, formatNumber } from "../../utils/format";
import { CONVERSION_STATUS } from "../../data/exchangeData";
import styles from "./ExchangeHistory.module.css";

const STATUS_META = {
  [CONVERSION_STATUS.COMPLETED]: { label: "Completed", icon: Check, cls: "statusCompleted" },
  [CONVERSION_STATUS.PROCESSING]: { label: "Processing", icon: Loader, cls: "statusProcessing" },
  [CONVERSION_STATUS.FAILED]: { label: "Failed", icon: X, cls: "statusFailed" },
};

export default function ExchangeHistory({ history }) {
  return (
    <section className={`${styles.panel} vl-glass`} aria-labelledby="recent-conversions-heading">
      <div className={styles.headerRow}>
        <h2 id="recent-conversions-heading" className={styles.heading}>
          Recent Conversions
        </h2>
        <button type="button" className={styles.viewAll}>
          View All
        </button>
      </div>

      {history.length === 0 ? (
        <div className={styles.empty}>
          <FileClock size={26} aria-hidden="true" />
          <p>No conversions yet. Your history will show up here.</p>
        </div>
      ) : (
        <ul className={styles.list}>
          {history.slice(0, 5).map((entry) => {
            const meta = STATUS_META[entry.status] || STATUS_META[CONVERSION_STATUS.COMPLETED];
            const StatusIcon = meta.icon;
            return (
              <li key={entry.id} className={styles.item}>
                <div className={styles.itemIcons} aria-hidden="true">
                  <GemIcon color={entry.gemColor || "violet"} size={20} />
                  <CoinIcon size={20} className={styles.itemIconCoin} />
                </div>
                <div className={styles.itemBody}>
                  <p className={styles.itemAmounts}>
                    {entry.gems} Gems → {formatNumber(entry.ves)} VEs
                  </p>
                  <p className={styles.itemDate}>{formatDate(entry.date)}</p>
                </div>
                <span className={`${styles.status} ${styles[meta.cls]}`}>
                  <StatusIcon size={12} strokeWidth={3} aria-hidden="true" />
                  {meta.label}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <button type="button" className={styles.fullHistoryBtn}>
        View Full History
      </button>
    </section>
  );
}
