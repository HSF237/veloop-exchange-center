import { Home, Wallet, Award, Repeat, User } from "lucide-react";
import { bottomNavItems } from "../../data/exchangeData";
import styles from "./BottomNav.module.css";

const ICONS = {
  home: Home,
  wallet: Wallet,
  award: Award,
  refresh: Repeat,
  user: User,
};

/**
 * Fixed mobile tab bar, shown <=991px alongside MobileHeader. Reuses the
 * centralized `bottomNavItems` data so the destination list isn't
 * duplicated between the sidebar drawer and this bar.
 */
export default function BottomNav({ activeId = "exchange-center" }) {
  return (
    <nav className={styles.nav} aria-label="Primary mobile navigation">
      {bottomNavItems.map((item) => {
        const Icon = ICONS[item.icon];
        const isActive = item.id === activeId;
        return (
          <a
            key={item.id}
            href="#"
            className={`${styles.item} ${isActive ? styles.itemActive : ""}`}
            aria-current={isActive ? "page" : undefined}
            onClick={(e) => e.preventDefault()}
          >
            <span className={styles.iconWrap}>
              <Icon size={19} strokeWidth={2} aria-hidden="true" />
            </span>
            <span className={styles.label}>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
