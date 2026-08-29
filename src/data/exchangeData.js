/**
 * exchangeData.js
 * -----------------------------------------------------------------------
 * Single source of truth for the Exchange Center's exchange logic.
 *
 * IMPORTANT: This file intentionally centralizes every exchange value,
 * rate, balance, and business rule so nothing is hardcoded inside JSX.
 * Components must consume this data rather than declaring their own
 * copies of conversion rates or balances.
 *
 * NOTE ON SOURCE OF TRUTH: this build was not handed an existing
 * VELOOP codebase to extract live values from, so the conversion
 * options/rates below are taken directly from the supplied reference
 * design (Daily Gem Conversion, Reward Conversion, Value Conversion,
 * Premium Conversions) and the starting balances shown there (420
 * Gems / 3,850 VEs). When this is wired to the real VELOOP backend,
 * everything in this file should be replaced by an API response —
 * see the "Future Backend Integration" section of the README.
 */

export const userBalances = {
  gems: 420,
  ves: 3850,
};

export const userProfile = {
  firstName: "Hasan",
  level: 7,
  veloopId: "78459",
};

export const exchangeOptions = [
  {
    id: "exchange-01",
    type: "gem-to-ve",
    badge: "Popular",
    gemColor: "violet",
    title: "Daily Gem Conversion",
    requiredGems: 28,
    receiveVEs: 151,
    description: "Convert your earned Gems into VEs instantly.",
    status: "available",
  },
  {
    id: "exchange-02",
    type: "gem-to-ve",
    badge: "Popular",
    gemColor: "blue",
    title: "Reward Conversion",
    requiredGems: 39,
    receiveVEs: 168,
    description: "Higher conversion for your better rewards.",
    status: "available",
  },
  {
    id: "exchange-03",
    type: "gem-to-ve",
    badge: null,
    gemColor: "green",
    title: "Value Conversion",
    requiredGems: 57,
    receiveVEs: 255,
    description: "Unlock greater value with more Gems.",
    status: "available",
  },
  {
    id: "exchange-04",
    type: "gem-to-ve",
    badge: null,
    gemColor: "amber",
    title: "Premium Conversions",
    requiredGems: 100,
    receiveVEs: 455,
    description: "Premium conversion for premium rewards.",
    status: "available",
  },
];

export const CONVERSION_STATUS = {
  COMPLETED: "completed",
  PROCESSING: "processing",
  FAILED: "failed",
};

export const recentConversions = [
  {
    id: "hist-01",
    gems: 28,
    ves: 151,
    gemColor: "violet",
    date: "2026-08-26T16:32:00",
    status: CONVERSION_STATUS.COMPLETED,
  },
  {
    id: "hist-02",
    gems: 39,
    ves: 168,
    gemColor: "blue",
    date: "2026-08-25T11:15:00",
    status: CONVERSION_STATUS.COMPLETED,
  },
  {
    id: "hist-03",
    gems: 57,
    ves: 255,
    gemColor: "green",
    date: "2026-08-23T18:40:00",
    status: CONVERSION_STATUS.COMPLETED,
  },
  {
    id: "hist-04",
    gems: 25,
    ves: 112,
    gemColor: "amber",
    date: "2026-08-20T09:10:00",
    status: CONVERSION_STATUS.COMPLETED,
  },
  {
    id: "hist-05",
    gems: 28,
    ves: 151,
    gemColor: "violet",
    date: "2026-08-19T15:22:00",
    status: CONVERSION_STATUS.FAILED,
  },
];

export const exchangeRules = [
  "Only eligible Gems can be exchanged.",
  "Exchange rates are predefined by VELOOP Rewards.",
  "Available conversions may vary.",
  "A successful conversion cannot be duplicated.",
  "Your balance is updated after successful conversion.",
  "Platform rules apply.",
];

export const howExchangeWorksSteps = [
  {
    step: "01",
    title: "Earn Gems",
    description: "Complete eligible activities and earn Gems.",
    icon: "gem",
  },
  {
    step: "02",
    title: "Choose Conversion",
    description: "Select a conversion that suits your Gems balance.",
    icon: "list",
  },
  {
    step: "03",
    title: "Review Exchange",
    description: "Review the details before confirming the conversion.",
    icon: "search",
  },
  {
    step: "04",
    title: "Confirm",
    description: "Confirm the exchange to convert your Gems.",
    icon: "shield-check",
  },
  {
    step: "05",
    title: "Receive VEs",
    description: "VEs are added to your balance instantly.",
    icon: "coin",
  },
];

export const infoDefinitions = {
  gems: {
    title: "Gems",
    description:
      "Gems are reward credits earned through eligible activities on VELOOP Rewards.",
  },
  ves: {
    title: "VEs",
    description:
      "VEs are VELOOP Rewards' virtual reward currency and may be used for eligible redemption options according to platform rules.",
  },
};

export const sidebarNavItems = [
  { id: "dashboard", label: "Dashboard", icon: "home" },
  { id: "wallet", label: "Wallet", icon: "wallet" },
  { id: "rewards", label: "Rewards", icon: "award" },
  { id: "level-up", label: "Level Up & Earn", icon: "sparkles" },
  { id: "exchange-center", label: "Exchange Center", icon: "refresh" },
  { id: "referrals", label: "Referrals", icon: "users" },
  { id: "history", label: "History", icon: "history" },
  { id: "support", label: "Support", icon: "help" },
];

/**
 * Reduced set of primary destinations for the mobile bottom tab bar.
 * Kept separate from sidebarNavItems (which powers the full desktop
 * sidebar / mobile drawer) rather than slicing that array, because the
 * bottom bar's 5 slots are a distinct, deliberately curated subset (e.g.
 * "Profile" isn't a sidebar entry at all).
 */
export const bottomNavItems = [
  { id: "dashboard", label: "Home", icon: "home" },
  { id: "wallet", label: "Wallet", icon: "wallet" },
  { id: "rewards", label: "Rewards", icon: "award" },
  { id: "exchange-center", label: "Exchange", icon: "refresh" },
  { id: "profile", label: "Profile", icon: "user" },
];

export const supportInfo = {
  title: "Need Help?",
  description: "Have questions about reward conversion? We're here to help.",
  cta: "Visit Help Center",
};
