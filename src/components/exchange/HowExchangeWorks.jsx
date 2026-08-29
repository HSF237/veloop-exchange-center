import { motion } from "framer-motion";
import { howExchangeWorksSteps } from "../../data/exchangeData";
import InfoTooltip from "./InfoTooltip";
import stepGemImg from "../../assets/steps/step-gem.png";
import stepListImg from "../../assets/steps/step-list.png";
import stepSearchImg from "../../assets/steps/step-search.png";
import stepShieldCheckImg from "../../assets/steps/step-shield-check.png";
import stepCoinImg from "../../assets/steps/step-coin.png";
import styles from "./HowExchangeWorks.module.css";

const STEP_ICONS = {
  gem: stepGemImg,
  list: stepListImg,
  search: stepSearchImg,
  "shield-check": stepShieldCheckImg,
  coin: stepCoinImg,
};

export default function HowExchangeWorks() {
  return (
    <section className={styles.section} aria-labelledby="how-exchange-works-heading">
      <h2 id="how-exchange-works-heading" className={styles.heading}>
        How Exchange Works <InfoTooltip text="Every conversion follows these five steps." />
      </h2>

      <div className={styles.pathway}>
        {howExchangeWorksSteps.map((step, i) => {
          const iconSrc = STEP_ICONS[step.icon];
          return (
            <div className={styles.stepWrap} key={step.step}>
              <motion.div
                className={styles.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className={styles.stepIcon}>
                  <img src={iconSrc} alt="" className={styles.stepIconImg} draggable={false} />
                </span>
                <span className={styles.stepNumber}>{step.step}</span>
                <p className={styles.stepTitle}>{step.title}</p>
                <p className={styles.stepDesc}>{step.description}</p>
              </motion.div>
              {i < howExchangeWorksSteps.length - 1 && <span className={styles.connector} aria-hidden="true" />}
            </div>
          );
        })}
      </div>
    </section>
  );
}
