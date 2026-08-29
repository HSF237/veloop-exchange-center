import { useState } from "react";
import { ShieldCheck, CheckCircle2, ChevronDown } from "lucide-react";
import { exchangeRules } from "../../data/exchangeData";
import InfoTooltip from "./InfoTooltip";
import { useIsMobile } from "../../hooks/useMediaQuery";
import styles from "./ExchangeRules.module.css";

function RulesList() {
  return (
    <ul className={styles.list}>
      {exchangeRules.map((rule) => (
        <li key={rule} className={styles.item}>
          <CheckCircle2 size={15} className={styles.check} aria-hidden="true" />
          <span>{rule}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Desktop: always-expanded panel, unchanged.
 * Mobile: same content behind a tap-to-expand header (default open, so it
 * reads the same as the reference) so it never becomes a wall of text
 * competing with the rest of the page.
 */
export default function ExchangeRules() {
  const isMobile = useIsMobile();
  const [expanded, setExpanded] = useState(true);

  if (!isMobile) {
    return (
      <section className={`${styles.panel} vl-glass`} aria-labelledby="exchange-rules-heading">
        <div className={styles.headerRow}>
          <h2 id="exchange-rules-heading" className={styles.heading}>
            Exchange Rules <InfoTooltip text="These rules govern every conversion on VELOOP Rewards." />
          </h2>
          <ShieldCheck size={34} className={styles.shield} aria-hidden="true" />
        </div>
        <RulesList />
      </section>
    );
  }

  return (
    <section className={`${styles.panel} vl-glass`} aria-labelledby="exchange-rules-heading">
      <button
        type="button"
        className={styles.mobileHeaderRow}
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls="exchange-rules-body"
      >
        <h2 id="exchange-rules-heading" className={styles.heading}>
          Exchange Rules
        </h2>
        <ChevronDown
          size={17}
          strokeWidth={2.4}
          className={`${styles.chevron} ${expanded ? styles.chevronOpen : ""}`}
          aria-hidden="true"
        />
      </button>
      {expanded && (
        <div id="exchange-rules-body">
          <RulesList />
        </div>
      )}
    </section>
  );
}
