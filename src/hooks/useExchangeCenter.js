import { useCallback, useMemo, useState } from "react";
import {
  exchangeOptions as baseExchangeOptions,
  userBalances,
  recentConversions as baseRecentConversions,
  CONVERSION_STATUS,
} from "../data/exchangeData";

/**
 * useExchangeCenter
 * -----------------------------------------------------------------------
 * Owns every piece of state and business logic for the Exchange Center:
 * balances, conversion eligibility, the confirm -> processing -> success
 * flow, and the recent-conversions ledger.
 *
 * Centralizing this in one hook means every component (cards, modal,
 * history, header balances) reads/derives from the same state instead of
 * each screen inventing its own copy of "what can I afford" logic.
 *
 * `loadState` simulates the data-fetch lifecycle (loading / error / ready)
 * that a real API call to the VELOOP backend would go through — see the
 * README's "Future Backend Integration" section for how this hook maps
 * onto real endpoints.
 */
// The manual "Gems Amount" calculator lets someone enter any number of
// Gems, not just one of the four fixed tiers — but the rate it previews
// still has to come from the existing exchange data rather than a made-up
// market price. Daily Gem Conversion (the first, baseline tier) supplies
// that rate; scaling it linearly is what keeps 28 Gems previewing at
// exactly 151 VEs (matching that tier) while still producing a reasonable
// estimate for any other amount.
const BASE_RATE_OPTION = baseExchangeOptions[0];
const GEM_TO_VE_RATE = BASE_RATE_OPTION.receiveVEs / BASE_RATE_OPTION.requiredGems;

export function useExchangeCenter() {
  const [loadState, setLoadState] = useState("ready"); // 'loading' | 'error' | 'ready'
  const [balances, setBalances] = useState(userBalances);
  const [history, setHistory] = useState(baseRecentConversions);

  // modal / conversion flow state
  const [activeOption, setActiveOption] = useState(null);
  const [flowStatus, setFlowStatus] = useState("idle"); // idle | confirm | processing | success | error

  const options = useMemo(
    () =>
      baseExchangeOptions.map((opt) => ({
        ...opt,
        eligible: balances.gems >= opt.requiredGems,
        gemsShort: Math.max(opt.requiredGems - balances.gems, 0),
      })),
    [balances.gems]
  );

  const openConversion = useCallback((optionId) => {
    const option = baseExchangeOptions.find((o) => o.id === optionId);
    if (!option) return;
    setActiveOption(option);
    setFlowStatus("confirm");
  }, []);

  // Same confirm -> processing -> success flow as the fixed tiers above,
  // just fed a synthetic "option" built from a manually entered Gems
  // amount instead of one looked up from exchangeOptions.
  const openCustomConversion = useCallback((gemsAmount) => {
    const requiredGems = Math.floor(gemsAmount);
    if (!requiredGems || requiredGems < 1) return;
    setActiveOption({
      id: "custom",
      type: "custom",
      badge: null,
      gemColor: "violet",
      title: "Custom Conversion",
      requiredGems,
      receiveVEs: Math.round(requiredGems * GEM_TO_VE_RATE),
      description: "Manually entered Gems conversion.",
    });
    setFlowStatus("confirm");
  }, []);

  const closeModal = useCallback(() => {
    setFlowStatus("idle");
    setActiveOption(null);
  }, []);

  const confirmConversion = useCallback(() => {
    if (!activeOption) return;
    setFlowStatus("processing");

    // Simulated network latency for the conversion request.
    window.setTimeout(() => {
      setBalances((prev) => ({
        gems: prev.gems - activeOption.requiredGems,
        ves: prev.ves + activeOption.receiveVEs,
      }));
      setHistory((prev) => [
        {
          id: `hist-${Date.now()}`,
          gems: activeOption.requiredGems,
          ves: activeOption.receiveVEs,
          gemColor: activeOption.gemColor,
          date: new Date().toISOString(),
          status: CONVERSION_STATUS.COMPLETED,
        },
        ...prev,
      ]);
      setFlowStatus("success");
    }, 1400);
  }, [activeOption]);

  const retryLoad = useCallback(() => {
    setLoadState("loading");
    window.setTimeout(() => setLoadState("ready"), 900);
  }, []);

  return {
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
    setLoadState,
    gemToVeRate: GEM_TO_VE_RATE,
  };
}
