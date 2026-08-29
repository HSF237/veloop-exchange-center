import {
  Home,
  Wallet,
  Award,
  Sparkles,
  Repeat,
  Users,
  History,
  HelpCircle,
  X,
  Gem,
} from "lucide-react";
import { sidebarNavItems, userProfile } from "../../data/exchangeData";
import EarnMoreGemsCard from "./EarnMoreGemsCard";
import styles from "./Sidebar.module.css";

const ICONS = {
  home: Home,
  wallet: Wallet,
  award: Award,
  sparkles: Sparkles,
  refresh: Repeat,
  users: Users,
  history: History,
  help: HelpCircle,
};

function SidebarUserCard() {
  return (
    <div className={`${styles.userCard} vl-glass`}>
      <div className={styles.avatar} aria-hidden="true">
        {userProfile.firstName.charAt(0)}
      </div>
      <div className={styles.userMeta}>
        <p className={styles.userGreeting}>
          Hello, <strong>{userProfile.firstName}</strong>
        </p>
        <span className={styles.levelBadge}>Level {userProfile.level}</span>
        <p className={styles.userId}>Veloop ID: {userProfile.veloopId}</p>
      </div>
    </div>
  );
}

function SidebarContent({ activeId = "exchange-center" }) {
  return (
    <>
      <div className={styles.brand}>
        <span className={styles.brandMark} aria-hidden="true">
          <Gem size={22} strokeWidth={2.2} />
        </span>
        <span className={styles.brandText}>
          VELOOP
          <span className={styles.brandSub}>REWARDS</span>
        </span>
      </div>

      <nav className={styles.nav} aria-label="Primary">
        <ul className={styles.navList}>
          {sidebarNavItems.map((item) => {
            const Icon = ICONS[item.icon];
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href="#"
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => e.preventDefault()}
                >
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{item.label}</span>
                  {isActive && <span className={styles.activeDot} aria-hidden="true" />}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.sidebarFooter}>
        <SidebarUserCard />
        <EarnMoreGemsCard />
      </div>
    </>
  );
}

/**
 * Desktop persistent sidebar (unchanged from the original implementation)
 * plus the slide-in mobile drawer with the FULL nav + account content.
 *
 * The drawer's open/closed state is now controlled by the caller
 * (ExchangeCenter, via MobileHeader's hamburger button) instead of being
 * owned internally — this is what lets the trigger button live inline in
 * the mobile header row instead of floating disconnected in a corner.
 */
export default function Sidebar({ mobileOpen = false, onCloseMobile }) {
  return (
    <>
      <aside className={styles.sidebar} aria-label="Sidebar navigation">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className={styles.mobileOverlay} role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className={styles.mobileBackdrop} onClick={onCloseMobile} />
          <aside className={styles.mobilePanel}>
            <button
              type="button"
              className={styles.mobileClose}
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
            >
              <X size={20} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  );
}
