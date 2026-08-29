import { Menu, Bell, Gem } from "lucide-react";
import styles from "./MobileHeader.module.css";

/**
 * Purpose-built mobile header — replaces TopBalanceHeader below the 991px
 * breakpoint instead of trying to squeeze the desktop pill-widget header
 * down. Hamburger + brand mark sit in one inline row on the left, so the
 * menu trigger no longer floats disconnected in its own corner; balance is
 * already surfaced immediately below in the hero's balance cards, so it
 * isn't repeated here.
 */
export default function MobileHeader({ onMenuClick, notificationCount = 3 }) {
  return (
    <header className={styles.header}>
      <button
        type="button"
        className={styles.menuBtn}
        onClick={onMenuClick}
        aria-label="Open navigation menu"
      >
        <Menu size={20} strokeWidth={2.2} />
      </button>

      <div className={styles.brand}>
        <span className={styles.brandMark} aria-hidden="true">
          <Gem size={16} strokeWidth={2.4} />
        </span>
        <span className={styles.brandText}>VELOOP</span>
      </div>

      <button
        type="button"
        className={styles.bellBtn}
        aria-label={`Notifications (${notificationCount} unread)`}
      >
        <Bell size={18} strokeWidth={2} />
        {notificationCount > 0 && <span className={styles.bellBadge}>{notificationCount}</span>}
      </button>
    </header>
  );
}
