import { useState } from "react";
import { ChevronRight, ChevronDown, Info } from "lucide-react";
import { GemIcon, CoinIcon } from "./visuals/RewardVisuals";
import InfoTooltip from "./InfoTooltip";
import { infoDefinitions } from "../../data/exchangeData";
import { useIsMobile } from "../../hooks/useMediaQuery";
import styles from "./InfoPanel.module.css";

function DefinitionsList() {
  return (
    <>
      <div className={styles.item}>
        <span className={styles.itemIcon}>
          <GemIcon color="violet" size={24} />
        </span>
        <div>
          <p className={styles.itemTitle}>
            {infoDefinitions.gems.title} <InfoTooltip text={infoDefinitions.gems.description} />
          </p>
          <p className={styles.itemText}>{infoDefinitions.gems.description}</p>
        </div>
      </div>

      <div className={styles.item}>
        <span className={styles.itemIcon}>
          <CoinIcon size={24} />
        </span>
        <div>
          <p className={styles.itemTitle}>
            {infoDefinitions.ves.title} <InfoTooltip text={infoDefinitions.ves.description} />
          </p>
          <p className={styles.itemText}>{infoDefinitions.ves.description}</p>
        </div>
      </div>

      <button type="button" className={styles.link}>
        View All Rules
        <ChevronRight size={15} strokeWidth={2.4} />
      </button>
    </>
  );
}

/**
 * Desktop: the full always-expanded panel, unchanged.
 * Mobile: a compact tap-to-expand bar — the reference keeps this section
 * short so it doesn't push conversions below the fold on a phone.
 */
export default function InfoPanel() {
  const isMobile = useIsMobile();
  const [expanded, setExpanded] = useState(false);

  if (!isMobile) {
    return (
      <aside className={`${styles.panel} vl-glass`} aria-label="What are Gems and VEs">
        <h2 className={styles.heading}>What are these?</h2>
        <DefinitionsList />
      </aside>
    );
  }

  return (
    <section className={`${styles.mobilePanel} vl-glass`} aria-label="What are Gems and VEs">
      <button
        type="button"
        className={styles.mobileToggle}
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls="info-panel-body"
      >
        <span className={styles.mobileToggleLeft}>
          <Info size={16} strokeWidth={2} aria-hidden="true" />
          What are these?
        </span>
        <ChevronDown
          size={16}
          strokeWidth={2.4}
          className={`${styles.chevron} ${expanded ? styles.chevronOpen : ""}`}
          aria-hidden="true"
        />
      </button>
      {expanded && (
        <div id="info-panel-body" className={styles.mobileBody}>
          <DefinitionsList />
        </div>
      )}
    </section>
  );
}
