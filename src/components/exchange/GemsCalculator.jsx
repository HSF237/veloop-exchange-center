import { useMemo, useState } from "react";
import { X, ShieldCheck, CheckCircle2, AlertTriangle, ArrowRight, RefreshCw } from "lucide-react";
import { GemIcon, CoinIcon } from "./visuals/RewardVisuals";
import InfoTooltip from "./InfoTooltip";
import { exchangeOptions, infoDefinitions } from "../../data/exchangeData";
import { formatNumber } from "../../utils/format";
import gemsFlowImg from "../../assets/gems-flow.png";
import rulesImg from "../../assets/rules-illustration.png";
import styles from "./GemsCalculator.module.css";

const INPUT_RULES = [
  "Minimum 1 Gem",
  "Cannot exceed your available Gems",
  "Use Max to select all available Gems",
  "Only eligible Gems can be converted",
];

/**
 * GemsCalculator — "Gems Amount" section.
 * -----------------------------------------------------------------------
 * Lets someone type any Gems amount (not just one of the four fixed
 * tiers) and preview what it converts to, while keeping both balances
 * visible at once. The preview rate is derived from the existing
 * exchangeOptions data (Daily Gem Conversion's rate, scaled) rather than
 * invented here — see useExchangeCenter's GEM_TO_VE_RATE. Confirming
 * reuses the exact same confirm -> processing -> success modal flow as
 * the fixed tiers via onConvert (useExchangeCenter's openCustomConversion).
 */
export default function GemsCalculator({ balances, gemToVeRate, onConvert }) {
  const baseTier = exchangeOptions[0]; // Daily Gem Conversion — the rate source & default amount
  const midTier = exchangeOptions[2]; // Value Conversion — the extra, desktop-only example
  const premiumTier = exchangeOptions[exchangeOptions.length - 1];

  const [gemsInput, setGemsInput] = useState(String(baseTier.requiredGems));

  const gemsNumber = Math.max(0, Math.floor(Number(gemsInput) || 0));
  const receiveVEs = Math.round(gemsNumber * gemToVeRate);
  const insufficientAmount = gemsNumber > balances.gems;
  const gemsShort = Math.max(gemsNumber - balances.gems, 0);
  const isValid = gemsNumber > 0 && !insufficientAmount;
  const gemsAfter = Math.max(balances.gems - gemsNumber, 0);
  const vesAfter = balances.ves + receiveVEs;

  // A 4th example (mid-tier, sourced from the existing Value Conversion
  // data rather than a made-up number) that only has room to show once
  // the calculator is in its wide 2-column desktop layout — see
  // .exampleChipExtra in the CSS, hidden below that breakpoint so the
  // 3-example mobile/tablet layout is untouched.
  const quickExamples = useMemo(() => {
    const overAmount = balances.gems + 1;
    return [
      { amount: baseTier.requiredGems, extra: false },
      { amount: midTier.requiredGems, extra: true },
      { amount: premiumTier.requiredGems, extra: false },
      { amount: overAmount, extra: false },
    ];
  }, [balances.gems, baseTier.requiredGems, midTier.requiredGems, premiumTier.requiredGems]);

  function handleChange(e) {
    const raw = e.target.value.replace(/[^\d]/g, "").slice(0, 6);
    setGemsInput(raw);
  }

  return (
    <section className={styles.wrap} aria-labelledby="gems-calculator-heading">
      <div className={styles.grid}>
        <div className={styles.leftCol}>
        <div className={`${styles.card} ${styles.amountCard}`}>
          <div className={styles.amountHeadRow}>
            <div className={styles.amountHeading}>
              <GemIcon color="violet" size={26} className={styles.headingGem} />
              <div>
                <h2 id="gems-calculator-heading" className={styles.cardTitle}>
                  Gems Amount <InfoTooltip text="Manually enter how many Gems you'd like to convert." />
                </h2>
                <p className={styles.cardSubtitle}>Enter the amount of Gems you want to convert</p>
              </div>
            </div>
            <img src={gemsFlowImg} alt="" className={styles.flowArt} draggable={false} />
          </div>

          <div className={styles.inputRow}>
            <label className={`${styles.inputBox} ${insufficientAmount ? styles.inputBoxError : ""}`}>
              <span className={styles.inputLabel}>You pay</span>
              <span className={styles.inputMain}>
                <GemIcon color="violet" size={26} />
                <input
                  type="text"
                  inputMode="numeric"
                  className={styles.input}
                  value={gemsInput}
                  onChange={handleChange}
                  aria-label="Gems amount to convert"
                  placeholder="0"
                />
                <span className={styles.inputUnit}>Gems</span>
                {gemsInput !== "" && (
                  <button
                    type="button"
                    className={styles.clearBtn}
                    onClick={() => setGemsInput("")}
                    aria-label="Clear amount"
                  >
                    <X size={14} />
                  </button>
                )}
              </span>
            </label>
            <button type="button" className={styles.maxBtn} onClick={() => setGemsInput(String(balances.gems))}>
              Max
            </button>
          </div>

          <div className={styles.availableRow}>
            <span>Available Balance</span>
            <span className={styles.availableValue}>
              <GemIcon color="violet" size={16} /> {formatNumber(balances.gems)} Gems
            </span>
          </div>

          {insufficientAmount && gemsNumber > 0 && (
            <div className={styles.insufficientNote} role="alert">
              <AlertTriangle size={15} aria-hidden="true" />
              <span>
                Insufficient Gems — you need {formatNumber(gemsShort)} more Gem{gemsShort === 1 ? "" : "s"} to make
                this conversion.
              </span>
            </div>
          )}
        </div>

        <div className={`${styles.card} ${styles.previewCard}`}>
          <h3 className={styles.cardTitle}>You Will Receive</h3>
          <div className={styles.previewRow}>
            <span className={styles.previewSide}>
              <GemIcon color="violet" size={30} />
              <span className={styles.previewText}>
                <span className={styles.previewAmount}>{formatNumber(gemsNumber)}</span>
                <span className={styles.previewUnit}>Gems</span>
              </span>
            </span>
            <ArrowRight size={18} className={styles.previewArrow} aria-hidden="true" />
            <span className={styles.previewSide}>
              <CoinIcon size={30} />
              <span className={styles.previewText}>
                <span className={`${styles.previewAmount} ${styles.previewAmountGold}`}>
                  {formatNumber(receiveVEs)}
                </span>
                <span className={styles.previewUnit}>VEs</span>
              </span>
            </span>
          </div>

          <div className={styles.rateRow}>
            <span>
              Conversion rate: <strong>{baseTier.requiredGems} Gems = {formatNumber(baseTier.receiveVEs)} VEs</strong>
            </span>
            <InfoTooltip text="Estimated using VELOOP Rewards' standard Gems-to-VEs conversion rate." />
          </div>

          <div className={styles.afterRow}>
            <span className={styles.afterLabel}>After conversion</span>
            <span className={styles.afterValues}>
              <GemIcon color="violet" size={14} /> {formatNumber(gemsAfter)} Gems
              <span className={styles.afterSep}>·</span>
              <CoinIcon size={14} /> {formatNumber(vesAfter)} VEs
            </span>
          </div>
        </div>

        <div className={`${styles.card} ${styles.examplesCard}`}>
          <h3 className={styles.cardTitle}>Quick Examples</h3>
          <div className={styles.examplesGrid}>
            {quickExamples.map(({ amount, extra }) => {
              const short = amount > balances.gems;
              const ves = Math.round(amount * gemToVeRate);
              return (
                <button
                  type="button"
                  key={amount}
                  className={`${styles.exampleChip} ${short ? styles.exampleChipError : styles.exampleChipOk} ${
                    extra ? styles.exampleChipExtra : ""
                  }`}
                  onClick={() => setGemsInput(String(amount))}
                >
                  <span className={styles.exampleBadge}>
                    {short ? <AlertTriangle size={13} /> : <CheckCircle2 size={13} />}
                  </span>
                  <span className={styles.exampleAmount}>
                    {formatNumber(amount)} <span className={styles.exampleUnit}>Gems</span>
                  </span>
                  {short ? (
                    <span className={styles.exampleResultError}>
                      Insufficient Gems
                      <small>(Exceeds your balance)</small>
                    </span>
                  ) : (
                    <span className={styles.exampleResultOk}>
                      You will receive
                      <strong>
                        <CoinIcon size={14} /> {formatNumber(ves)} VEs
                      </strong>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        </div>

        <div className={styles.rightCol}>
        <div className={`${styles.card} ${styles.balancesCard}`}>
          <h3 className={styles.cardTitle}>Your Balances</h3>
          <div className={styles.balanceRow}>
            <GemIcon color="violet" size={30} />
            <span className={styles.balanceRowText}>
              <span className={styles.balanceValue}>{formatNumber(balances.gems)}</span>
              <span className={styles.balanceLabel}>Available Gems</span>
            </span>
            <InfoTooltip text={infoDefinitions.gems.description} />
          </div>
          <div className={styles.balanceDivider} />
          <div className={styles.balanceRow}>
            <CoinIcon size={30} />
            <span className={styles.balanceRowText}>
              <span className={styles.balanceValue}>{formatNumber(balances.ves)}</span>
              <span className={styles.balanceLabel}>Available VEs</span>
            </span>
            <InfoTooltip text={infoDefinitions.ves.description} />
          </div>
          <p className={styles.balancesFooter}>Balances update after successful conversion.</p>
        </div>

        <div className={`${styles.card} ${styles.connectedCard}`}>
          <ShieldCheck size={22} className={styles.connectedIcon} aria-hidden="true" />
          <div>
            <p className={styles.connectedTitle}>Connected to your balance</p>
            <p className={styles.connectedText}>
              The Gems amount you enter is limited by your available Gems balance.
            </p>
          </div>
        </div>

        <div className={`${styles.card} ${styles.rulesCard}`}>
          <h3 className={styles.cardTitle}>
            Input Rules <InfoTooltip text="What's allowed when entering a Gems amount." />
          </h3>
          <ul className={styles.rulesList}>
            {INPUT_RULES.map((rule) => (
              <li key={rule}>
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          <img src={rulesImg} alt="" className={styles.rulesArt} draggable={false} />
        </div>
        </div>

        <div className={styles.ctaRow}>
          <button type="button" className={styles.ctaBtn} disabled={!isValid} onClick={() => onConvert(gemsNumber)}>
            <RefreshCw size={16} aria-hidden="true" />
            Preview Conversion
          </button>
        </div>
      </div>
    </section>
  );
}
