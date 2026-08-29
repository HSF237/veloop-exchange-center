import { Gift } from "lucide-react";
import styles from "./EmptyState.module.css";

export default function EmptyState() {
  return (
    <div className={styles.wrap}>
      <div className={styles.iconWrap} aria-hidden="true">
        <Gift size={26} />
      </div>
      <p className={styles.title}>No conversions available right now.</p>
      <p className={styles.text}>New reward conversion opportunities will appear here when available.</p>
    </div>
  );
}
