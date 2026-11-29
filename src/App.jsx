import Header from './components/home/Header'
import Quote from './components/home/Quote'
import Why from './components/home/Why'
import Loading from './components/home/Loading';
import Motion from './components/home/Motion';
import VideoSection from './components/home/VideoSection';
import Designs from './components/home/Designs';
import Onwards from './components/home/Onwards';

import { useState, useEffect, useRef } from 'react';

import './App.css'
import 'lenis/dist/lenis.css'

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Footer from './components/home/Footer';
import Lenis from 'lenis';
import Pinned from './components/home/Pinned';
import RightScroller from './components/home/RightScroller';

function App() {
  const lenisRef = useRef(null);
  const [catArray, setCatArray] = useState([]);
  const [loading, setLoading] = useState(true);

  const xTo = useRef(null);
  const yTo = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Optimized smooth scrolling with Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // Sync Lenis scroll with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Drive Lenis through GSAP ticker for a single unified animation loop
    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // High performance cursor tracking without timeline spam
    xTo.current = gsap.quickTo(".cursor-diff", "x", { duration: 0.15, ease: "power2.out" });
    yTo.current = gsap.quickTo(".cursor-diff", "y", { duration: 0.15, ease: "power2.out" });

    // Fallback: ensure loading dismisses when page assets load
    const handleLoad = () => {
      setTimeout(() => setLoading(false), 2000);
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    return () => {
      window.removeEventListener('load', handleLoad);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  const handleMouseMove = (e) => {
    if (xTo.current && yTo.current) {
      xTo.current(e.clientX);
      yTo.current(e.clientY);
    }
  };

  return (
    <div className='whole-page' onMouseMove={handleMouseMove}>
      <div className="cursor-diff"></div>

      <Loading loading={loading}/>
      <VideoSection />
      <Header />
      <Why />
      <Motion/>
      <Quote />
      <RightScroller />
      <Pinned/>
      <Designs catArray={catArray} setCatArray={setCatArray} setLoading={setLoading} loading={loading}/>
      <Onwards catArray={catArray}/>
      <Footer catArray={catArray}/>     
    </div>
  );
}

export default App;
