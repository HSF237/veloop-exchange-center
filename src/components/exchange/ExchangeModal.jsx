import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowDown, Loader2 } from "lucide-react";
import { GemIcon, CoinIcon } from "./visuals/RewardVisuals";
import ConversionSuccess from "./ConversionSuccess";
import { formatNumber } from "../../utils/format";
import { useIsMobile } from "../../hooks/useMediaQuery";
import styles from "./ExchangeModal.module.css";

// Desktop: centered dialog, fade + scale.
const DESKTOP_VARIANTS = {
  initial: { opacity: 0, scale: 0.92, y: 10 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.94, y: 6 },
};

// Mobile: bottom sheet, slides up from off-screen — a centered modal on a
// 375px-wide screen leaves cramped side margins and tiny tap targets, so
// this is a distinct mobile-native presentation, not the same dialog scaled
// down.
const SHEET_VARIANTS = {
  initial: { opacity: 1, y: "100%" },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 1, y: "100%" },
};

export default function ExchangeModal({ option, balances, status, onConfirm, onClose }) {
  const dialogRef = useRef(null);
  const isMobile = useIsMobile();

  // Escape-to-close + focus trap entry point (accessibility requirement)
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape" && status !== "processing") {
        onClose();
      }
    }
    document.addEventListener("keydown", handleKey);
    dialogRef.current?.focus();
    return () => document.removeEventListener("keydown", handleKey);
  }, [status, onClose]);

  if (!option) return null;

  const gemsAfter = balances.gems - option.requiredGems;
  const vesAfter = balances.ves + option.receiveVEs;
  const isProcessing = status === "processing";
  const isSuccess = status === "success";
  const variants = isMobile ? SHEET_VARIANTS : DESKTOP_VARIANTS;

  return createPortal(
    <AnimatePresence>
      <div className={`${styles.overlay} ${isMobile ? styles.overlaySheet : ""}`} role="presentation">
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={isProcessing ? undefined : onClose}
        />
        <motion.div
          className={`${styles.dialog} ${isMobile ? styles.dialogSheet : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="exchange-modal-title"
          tabIndex={-1}
          ref={dialogRef}
          initial={variants.initial}
          animate={variants.animate}
          exit={variants.exit}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {isMobile && <span className={styles.grabber} aria-hidden="true" />}

          {!isProcessing && !isSuccess && (
            <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close dialog">
              <X size={18} />
            </button>
          )}

          {isSuccess ? (
            <ConversionSuccess option={option} onContinue={onClose} />
          ) : (
            <>
              <h2 id="exchange-modal-title" className={styles.title}>
                Confirm Conversion
              </h2>

              <div className={styles.exchangeRow}>
                <div className={styles.exchangeSide}>
                  <GemIcon color={option.gemColor} size={44} />
                  <span className={styles.exchangeAmount}>{option.requiredGems} Gems</span>
                </div>
                <ArrowDown size={18} className={styles.exchangeArrow} aria-hidden="true" />
                <div className={styles.exchangeSide}>
                  <CoinIcon size={44} />
                  <span className={styles.exchangeAmountGold}>{formatNumber(option.receiveVEs)} VEs</span>
                </div>
              </div>

              <div className={styles.afterGrid}>
                <div className={styles.afterCell}>
                  <span className={styles.afterLabel}>Gems after conversion</span>
                  <span className={styles.afterValue}>{formatNumber(gemsAfter)}</span>
                </div>
                <div className={styles.afterCell}>
                  <span className={styles.afterLabel}>VEs after conversion</span>
                  <span className={styles.afterValue}>{formatNumber(vesAfter)}</span>
                </div>
              </div>

              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.cancelBtn}
                  onClick={onClose}
                  disabled={isProcessing}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className={styles.confirmBtn}
                  onClick={onConfirm}
                  disabled={isProcessing}
                  aria-busy={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 size={16} className={styles.spinner} aria-hidden="true" />
                      Converting...
                    </>
                  ) : (
                    "Confirm Conversion"
                  )}
                </button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}
