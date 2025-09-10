"use client";

import { Button } from "antd";
import * as React from "react";
import { useRef } from "react";
import { useScroll, useSpring, animated, SpringValue } from "@react-spring/web";
import styles from "../../landingpage/Styles/Banner.module.css";
import LogoSlider from "@/app/landingpage/Components/LogoSlider";
import Lottie from "lottie-react";
import PlayButton from "../../../accets/PlayButton.json";
import CircleGlow from "../../../accets/CircleGlow.json";
import DemoVideoAnim from "./DemoVideoAnim";

interface BannerProps {
  scrollYProgress: SpringValue<number>;
}

const Banner: React.FC<BannerProps> = ({ scrollYProgress }) => {
  // Animate heading based on scroll progress
  const headingSpring = useSpring({
    scale: scrollYProgress.to([0, 0.3], [1, 0.8]),
    opacity: scrollYProgress.to([0, 0.3], [1, 0]),
    config: { tension: 120, friction: 30 },
  });

  const textSpring = useSpring({
    scale: scrollYProgress.to([0.1, 0.4], [1, 0.85]),
    opacity: scrollYProgress.to([0.1, 0.4], [1, 0]),
    config: { tension: 120, friction: 30 },
  });

  const buttonSpring = useSpring({
    scale: scrollYProgress.to([0.15, 0.45], [1, 0.85]),
    opacity: scrollYProgress.to([0.15, 0.45], [1, 0]),
    config: { tension: 120, friction: 30 },
  });

  const videoSpring = useSpring({
    y: scrollYProgress.to([0, 0.5], [100, 0]), // start moving from top
    // opacity: scrollYProgress.to([0, 0.1], [0, 1]), // fade in from top
    config: { tension: 120, friction: 30 },
  });

  const cloud1Spring = useSpring({
    from: { y: 0 },
    y: scrollYProgress.to((v) => v * 400), // slowest
    config: { tension: 50, friction: 20 },
  });

  const cloud2Spring = useSpring({
    from: { y: 0 },
    y: scrollYProgress.to((v) => v * 400), // medium
    config: { tension: 50, friction: 20 },
  });

  return (
    <div className={styles.Banner}>
      <animated.h1 style={headingSpring} className={styles.banner_heading}>
        LithiFY by 44.01: <span>Digital MRV</span> for Permanent Carbon Removal
      </animated.h1>

      <animated.p style={textSpring}>
        You have the power to reverse the damage. Our carbon removal platform
        turns action into impact — for your family, your planet, your legacy.
      </animated.p>

      <animated.div style={buttonSpring}>
        <Button type="primary" className={styles.mainbutton}>
          Request Demo
        </Button>
      </animated.div>

      <animated.div className={styles.demo_video}>
        <DemoVideoAnim />
        <animated.img
          src="/cloud.png"
          alt="cloud"
          className={styles.video_cloud1}
          style={cloud1Spring}
        />
        <animated.img
          src="/cloud.png"
          alt="cloud"
          className={styles.video_cloud2}
          style={cloud2Spring}
        />

        <div className={styles.lottieAnim}>
          <Lottie
            animationData={CircleGlow}
            loop
            autoplay
            className={styles.lottie}
            style={{ width: 300, height: 300, zIndex: "8" }}
          />
        </div>
        <div className={styles.lottieAnim}>
          <Lottie
            animationData={PlayButton}
            loop
            autoplay
            className={styles.lottie1}
            style={{ width: 200, height: 200 }}
          />
        </div>
      </animated.div>

      <div className={styles.landing_Header}>
        <div className={styles.content}>
          <p>Our Clients</p>
          <h2>Trusted By Over 100+ Clients Over 30+ Country</h2>
        </div>
      </div>

      <LogoSlider />
    </div>
  );
};

export default Banner;
