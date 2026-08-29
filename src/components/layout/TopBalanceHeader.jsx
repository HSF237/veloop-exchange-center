import { Bell } from "lucide-react";
import { GemIcon, CoinIcon } from "../exchange/visuals/RewardVisuals";
import InfoTooltip from "../exchange/InfoTooltip";
import { formatNumber } from "../../utils/format";
import styles from "./TopBalanceHeader.module.css";

export default function TopBalanceHeader({ gems, ves, notificationCount = 3 }) {
  return (
    <header className={styles.header}>
      <div className={styles.spacer} />

      <div className={styles.widgets}>
        <div className={`${styles.widget} ${styles.widgetGems}`}>
          <GemIcon color="violet" size={22} />
          <div className={styles.widgetText}>
            <strong>{formatNumber(gems)}</strong>
            <span>Gems</span>
          </div>
          <InfoTooltip text="Gems are reward credits earned through eligible activities." />
        </div>

        <div className={`${styles.widget} ${styles.widgetVes}`}>
          <CoinIcon size={22} />
          <div className={styles.widgetText}>
            <strong>{formatNumber(ves)}</strong>
            <span>VEs</span>
          </div>
          <InfoTooltip text="VEs are VELOOP Rewards' virtual reward currency." />
        </div>

        <button type="button" className={styles.bellBtn} aria-label={`Notifications (${notificationCount} unread)`}>
          <Bell size={18} strokeWidth={2} />
          {notificationCount > 0 && <span className={styles.bellBadge}>{notificationCount}</span>}
        </button>
      </div>
    </header>
  );
}
