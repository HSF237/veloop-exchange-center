import { AlertTriangle } from "lucide-react";
import styles from "./ErrorState.module.css";

export default function ErrorState({ onRetry }) {
  return (
    <div className={styles.wrap} role="alert">
      <div className={styles.iconWrap} aria-hidden="true">
        <AlertTriangle size={26} />
      </div>
      <p className={styles.title}>Unable to load exchange options.</p>
      <p className={styles.text}>Please try again.</p>
      <button type="button" className={styles.retryBtn} onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}
