import React from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGithub,
  SiFirebase,
  SiVercel,
  SiTypescript,
  SiNextdotjs,
  SiRedux,
  SiPostman,
  SiFigma,
  SiDocker,
} from "react-icons/si";

// আউটার রিং (Hero স্টাইল অনুযায়ী ১০টি আইকন)
const outerIcons = [
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiGithub,
  SiVercel,
  SiFirebase,
  SiNextdotjs,
  SiDocker,
  SiPostman,
  SiFigma,
];

// ইনার রিং (7টি আইকন)
const innerIcons = [
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiExpress,
  SiTypescript,
  SiRedux,
];

const RotatingSkills = () => {
  return (
    <section className="relative flex justify-center items-center py-16 overflow-hidden">
      {/* Outer Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 40,
          ease: "linear",
        }}
        className="relative w-[480px] h-[480px] flex justify-center items-center"
      >
        {outerIcons.map((Icon, i) => {
          const angle = (360 / outerIcons.length) * i;
          return (
            <div
              key={i}
              className="absolute"
              style={{
                transform: `rotate(${angle}deg) translate(220px) rotate(-${angle}deg)`,
              }}
            >
              {/* Hero সেকশনের সোশ্যাল আইকনের মতো স্টাইল */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                className="p-4 bg-white text-slate-900 rounded-2xl shadow-md border border-slate-200 hover:shadow-xl hover:text-[#FF5722] transition-all flex items-center justify-center"
              >
                <Icon size={28} />
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* Inner Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          repeat: Infinity,
          duration: 30,
          ease: "linear",
        }}
        className="absolute w-[300px] h-[300px] flex justify-center items-center"
      >
        {innerIcons.map((Icon, i) => {
          const angle = (360 / innerIcons.length) * i;
          return (
            <div
              key={i}
              className="absolute"
              style={{
                transform: `rotate(${angle}deg) translate(130px) rotate(-${angle}deg)`,
              }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                className="p-3 bg-white text-slate-800 rounded-xl shadow-md border border-slate-200 hover:text-[#FF5722] transition-all flex items-center justify-center"
              >
                <Icon size={22} />
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* Center Piece - Hero Badge Style */}
      <div className="absolute z-10 flex flex-col items-center justify-center">
        <div className="w-20 h-20 bg-orange-100 rounded-3xl border-4 border-white shadow-xl flex items-center justify-center">
          <span className="text-[#FF5722] font-black text-xs tracking-tighter">
            SKILLS
          </span>
        </div>
        {/* ডেকোরেশন হিসেবে ছোট একটি ডট */}
        <div className="mt-2 w-2 h-2 bg-[#FF5722] rounded-full animate-pulse"></div>
      </div>
    </section>
  );
};

export default RotatingSkills;
