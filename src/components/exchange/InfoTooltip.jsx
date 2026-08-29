import { useId, useState } from "react";
import { Info } from "lucide-react";
import styles from "./InfoTooltip.module.css";

/**
 * Small accessible info icon + tooltip. Works on hover (mouse) and on
 * focus/click (keyboard + touch), and exposes the tooltip text to
 * screen readers via aria-describedby.
 */
export default function InfoTooltip({ text, size = 14 }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <span className={styles.wrap}>
      <button
        type="button"
        className={styles.trigger}
        aria-describedby={id}
        aria-label="More information"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
      >
        <Info size={size} strokeWidth={2} />
      </button>
      <span role="tooltip" id={id} className={`${styles.bubble} ${open ? styles.bubbleOpen : ""}`}>
        {text}
      </span>
    </span>
  );
}
