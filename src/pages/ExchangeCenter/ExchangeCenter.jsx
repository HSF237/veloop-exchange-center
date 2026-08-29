import { useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import TopBalanceHeader from "../../components/layout/TopBalanceHeader";
import MobileHeader from "../../components/layout/MobileHeader";
import BottomNav from "../../components/layout/BottomNav";
import EarnMoreGemsCard from "../../components/layout/EarnMoreGemsCard";
import ExchangeHero from "../../components/exchange/ExchangeHero";
import InfoPanel from "../../components/exchange/InfoPanel";
import GemsCalculator from "../../components/exchange/GemsCalculator";
import AvailableConversions from "../../components/exchange/AvailableConversions";
import ExchangeHistory from "../../components/exchange/ExchangeHistory";
import HowExchangeWorks from "../../components/exchange/HowExchangeWorks";
import ExchangeRules from "../../components/exchange/ExchangeRules";
import SupportCard from "../../components/exchange/SupportCard";
import ExchangeModal from "../../components/exchange/ExchangeModal";
import ExchangeLoader from "../../components/exchange/ExchangeLoader";
import ErrorState from "../../components/exchange/ErrorState";
import { useExchangeCenter } from "../../hooks/useExchangeCenter";
import { useIsMobile } from "../../hooks/useMediaQuery";
import styles from "./ExchangeCenter.module.css";

export default function ExchangeCenter() {
  const {
    loadState,
    balances,
    options,
    history,
    activeOption,
    flowStatus,
    openConversion,
    openCustomConversion,
    closeModal,
    confirmConversion,
    retryLoad,
    gemToVeRate,
  } = useExchangeCenter();

  const isMobile = useIsMobile();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className={styles.shell}>
      <Sidebar mobileOpen={mobileNavOpen} onCloseMobile={() => setMobileNavOpen(false)} />

      <div className={styles.main}>
        {isMobile ? (
          <MobileHeader onMenuClick={() => setMobileNavOpen(true)} notificationCount={3} />
        ) : (
          <TopBalanceHeader gems={balances.gems} ves={balances.ves} />
        )}

        <div className={`${styles.content} ${isMobile ? styles.contentMobile : ""} vl-container`}>
          {loadState === "loading" && <ExchangeLoader />}

          {loadState === "error" && <ErrorState onRetry={retryLoad} />}

          {loadState === "ready" && (
            <div className={styles.layoutGrid}>
              <div className={styles.areaHero}>
                <ExchangeHero gems={balances.gems} ves={balances.ves} />
              </div>

              <div className={styles.areaInfo}>
                <InfoPanel />
              </div>

              <div className={styles.areaCalculator}>
                <GemsCalculator balances={balances} gemToVeRate={gemToVeRate} onConvert={openCustomConversion} />
              </div>

              <div className={styles.areaConversions}>
                <AvailableConversions options={options} onConvert={openConversion} />
              </div>

              <div className={styles.areaHow}>
                <HowExchangeWorks />
              </div>

              <div className={styles.areaHistory}>
                <ExchangeHistory history={history} />
              </div>

              {isMobile && (
                <div className={styles.areaEarn}>
                  <EarnMoreGemsCard compact />
                </div>
              )}

              <div className={styles.areaRules}>
                <ExchangeRules />
              </div>

              {isMobile && (
                <div className={styles.areaSupport}>
                  <SupportCard />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {isMobile && <BottomNav activeId="exchange-center" />}

      {flowStatus !== "idle" && (
        <ExchangeModal
          option={activeOption}
          balances={balances}
          status={flowStatus}
          onConfirm={confirmConversion}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
