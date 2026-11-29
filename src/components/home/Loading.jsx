import { useState, useEffect } from "react";
import './Loading.css'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// eslint-disable-next-line react/prop-types
export default function Loading({loading}) {
  const [text, setText] = useState(``);
  const [loadingAnimationFinished, setLoadingAnimationFinished] = useState(false);
  const [visible, setVisible] = useState(true);
  const textArray = [
    "FIREFIST",
    "DESIGNS",
    "Art in Every Click",
  ];

  useEffect(() => {
    if (!loading && loadingAnimationFinished) {
      gsap.to('.loading', {
        opacity: 0,
        duration: 0.8,
        ease: "power3.inOut",
        onComplete: () => {
          setVisible(false);
          ScrollTrigger.refresh();
        }
      });
    }
  }, [loading, loadingAnimationFinished]);

  useEffect(() => {
    let isCancelled = false;
    const timeouts = [];

    textArray.forEach((ele, i) => {
      const t = setTimeout(() => {
        if (!isCancelled) loadScramble(ele);
      }, i * 2000);
      timeouts.push(t);
    });

    // Ensure minimum display of initial scramble before allowing dismissal
    const finishTimeout = setTimeout(() => {
      if (!isCancelled) setLoadingAnimationFinished(true);
    }, 2000);
    timeouts.push(finishTimeout);

    function loadScramble(txt) {
      const interval = setInterval(() => {
        if (!isCancelled) setText(randomSymbols(txt.length));
      }, 50);
      const intTimeout = setTimeout(() => {
        clearInterval(interval);
        if (!isCancelled) setText(txt);
      }, 1200);
      timeouts.push(intTimeout);
    }

    return () => {
      isCancelled = true;
      timeouts.forEach(clearTimeout);
    };
  }, []);

  function randomSymbols(length) {
    const symbols = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:',.<>/?";
    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * symbols.length);
      result += symbols[randomIndex];
    }
    return result;
  }

  if (!visible) return null;

  return (
    <div className="loading">
      <h1>{text}</h1>
    </div>
  );
}