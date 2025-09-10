import React from "react";
import styles from "../Styles/StepProgress.module.css";
import { IoCheckmarkCircle } from "react-icons/io5";
import clsx from "clsx";
import { motion } from "motion/react";

interface StepProgressProps {
  steps: string[];
  currentStep: number; // index of active step (0-based)
  setCurrent: (stepIndex: number) => void;
}

const StepProgress: React.FC<StepProgressProps> = ({
  steps,
  currentStep,
  setCurrent,
}) => {
  const handleOnClick = (index: number) => {
    setCurrent(index);
  };

  console.log(currentStep);

  return (
    <div className={styles.container}>
      <div className={styles.innerCon}>
        {steps.map((step, index) => {
          return (
            <div
              key={index}
              className={styles.stepWrapper}
              onClick={() => handleOnClick(index)}
            >
              {/* Finished step */}
              {index < currentStep ? (
                <div className={styles.finishCon}>
                  <IoCheckmarkCircle className={styles.finishIcon} />

                  <span
                    className={`${styles.label} ${
                      index === currentStep ? styles.labelActive : ""
                    }`}
                  >
                    {step}
                  </span>
                </div>
              ) : index === currentStep ? (
                /* Active step */
                <div className={`${styles.circle} ${styles.active}`}>
                  <div className={styles.innerCircle}></div>
                  <span
                    className={`${styles.label} ${
                      index === currentStep ? styles.labelActive : ""
                    }`}
                  >
                    {step}
                  </span>
                </div>
              ) : (
                /* Upcoming step */
                <div className={styles.waitingcircle}>
                  <span className={styles.label}>{step}</span>
                </div>
              )}

              {/* Label */}

              {/* Line between steps */}
              {index < steps.length - 1 && (
                <div className={styles.lineCon}>
                  <div className={styles.line}></div>
                  <motion.div
                    className={styles.finishLine}
                    initial={{ width: "0%" }}
                    animate={{ width: index < currentStep ? "90%" : "0%" }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  ></motion.div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <span className={styles.currentlabel}>{steps[currentStep]}</span>
    </div>
  );
};

export default StepProgress;
