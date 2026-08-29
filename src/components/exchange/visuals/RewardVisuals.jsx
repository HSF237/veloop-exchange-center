import veCoinImg from "../../../assets/ve-coin.png";
import gemVioletImg from "../../../assets/gem-violet.png";
import gemBlueImg from "../../../assets/gem-blue.png";
import gemGreenImg from "../../../assets/gem-green.png";
import gemRedImg from "../../../assets/gem-red.png";
import heroPortalImg from "../../../assets/hero-portal.png";
import styles from "./RewardVisuals.module.css";

const GEM_IMAGES = {
  violet: gemVioletImg,
  blue: gemBlueImg,
  green: gemGreenImg,
  red: gemRedImg,
  // legacy alias: earlier tiers referenced "amber" before the real gem
  // photography replaced the flat SVG glyphs — Premium Conversions now
  // uses the red gem, so amber quietly resolves to the same asset.
  amber: gemRedImg,
};

/**
 * A faceted reward gem — a real rendered gem asset per color (matching
 * the VE coin's real-asset treatment) rather than a flat SVG glyph.
 */
export function GemIcon({ color = "violet", size = 40, className = "" }) {
  const src = GEM_IMAGES[color] || GEM_IMAGES.violet;
  return (
    <img
      src={src}
      width={size}
      height={size}
      className={`${styles.gem} ${className}`}
      alt={`${color} gem`}
      draggable={false}
    />
  );
}

/** The VE coin — a real rendered reward asset rather than a flat SVG glyph. */
export function CoinIcon({ size = 40, className = "" }) {
  return (
    <img
      src={veCoinImg}
      width={size}
      height={size}
      className={`${styles.coin} ${className}`}
      alt="VE coin"
      draggable={false}
    />
  );
}

/**
 * Small inline "gem → coin" glyph used on conversion cards. Just the two
 * assets themselves with an arrow between them — no circular badge/ring
 * or glow behind them.
 */
export function ConversionGlyph({ gemColor = "violet" }) {
  return (
    <div className={styles.glyphRow}>
      <GemIcon color={gemColor} size={38} />
      <svg className={styles.glyphArrow} width="28" height="14" viewBox="0 0 28 14" aria-hidden="true">
        <path d="M0 7 H22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M18 2 L24 7 L18 12" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {/* The coin asset has more built-in transparent padding above/below
          its disc than the gem asset has around its facets, so at equal
          box sizes the coin reads visibly smaller — sizing it up
          compensates so the two look like a matched pair. */}
      <CoinIcon size={46} />
    </div>
  );
}

/**
 * The large hero illustration: gem → conversion portal → VE coin, as a
 * single real rendered composite reward asset (matching the treatment of
 * the individual gem/coin assets) rather than separately animated SVG
 * pieces. Rendered static, matching the reference exactly.
 */
export function HeroPortal() {
  return (
    <div className={styles.heroStage} aria-hidden="true">
      <img
        src={heroPortalImg}
        alt=""
        className={styles.heroArtwork}
        draggable={false}
      />
    </div>
  );
}
