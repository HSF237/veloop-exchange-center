import { GemIcon, CoinIcon } from "./visuals/RewardVisuals";
import InfoTooltip from "./InfoTooltip";
import { formatNumber } from "../../utils/format";
import styles from "./BalanceOverview.module.css";

export default function BalanceOverview({ gems, ves }) {
  return (
    <div className={styles.row}>
      <div className={`${styles.card} ${styles.cardGems}`}>
        <GemIcon color="violet" size={32} />
        <div className={styles.cardBody}>
          <div className={styles.cardLabel}>
            Available Gems <InfoTooltip text="Gems earned from eligible VELOOP activities." />
          </div>
          <div className={styles.cardValue}>{formatNumber(gems)}</div>
          <div className={styles.cardCaption}>Your Reward Gems</div>
        </div>
        <GemIcon color="violet" size={22} className={styles.cardGhostIcon} />
      </div>

      <div className={`${styles.card} ${styles.cardVes}`}>
        <CoinIcon size={32} />
        <div className={styles.cardBody}>
          <div className={styles.cardLabel}>
            Available VEs <InfoTooltip text="VELOOP Rewards' virtual reward currency." />
          </div>
          <div className={styles.cardValue}>{formatNumber(ves)}</div>
          <div className={styles.cardCaption}>Your VE Balance</div>
        </div>
        <CoinIcon size={22} className={styles.cardGhostIcon} />
      </div>
    </div>
  );
}
