import React, { useEffect } from "react";
import Navbar from "../Components/Navbar/Navbar";
import { Outlet } from "react-router";
import Footer from "../Components/Footer/Footer";

// ১. লাইব্রেরিগুলো ইম্পোর্ট করুন
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ২. GSAP প্লাগইন রেজিস্টার করুন
gsap.registerPlugin(ScrollTrigger);

const MainLayout = () => {
  useEffect(() => {
    // ৩. Lenis সেটআপ করুন
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // ৪. Lenis-কে GSAP এর ScrollTrigger এর সাথে কানেক্ট করুন
    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // ক্লিনআপ ফাংশন
    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="selection:bg-[var(--accent)] selection:text-white">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
