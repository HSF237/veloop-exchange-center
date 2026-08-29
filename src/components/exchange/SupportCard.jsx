import { Headset } from "lucide-react";
import { supportInfo } from "../../data/exchangeData";
import styles from "./SupportCard.module.css";

/** Compact "Need Help?" section shown at the end of the mobile page flow. */
export default function SupportCard() {
  return (
    <section className={`${styles.card} vl-glass`} aria-label="Support">
      <div className={styles.iconWrap} aria-hidden="true">
        <Headset size={22} strokeWidth={2} />
      </div>
      <div className={styles.body}>
        <h2 className={styles.title}>{supportInfo.title}</h2>
        <p className={styles.text}>{supportInfo.description}</p>
        <button type="button" className={styles.cta}>
          {supportInfo.cta}
        </button>
      </div>
    </section>
  );
}
