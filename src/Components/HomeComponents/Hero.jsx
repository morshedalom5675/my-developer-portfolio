import React from "react";
import {
  Github,
  Linkedin,
  Facebook,
  Twitter,
  Download,
  ArrowRight,
} from "lucide-react";
import { Link as ScrollLink } from "react-scroll"; // react-scroll ইম্পোর্ট করা হলো
import image from "../../assets/41559.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-[#F8FAFC] hero-pattern">
      {/* Profile Image */}
      <div className="mb-10 flex justify-center">
        <div className="w-64 h-64 md:w-72 md:h-72 bg-orange-100 rounded-[50px] border-[6px] border-white shadow-2xl overflow-hidden flex items-end justify-center">
          <img
            src={image}
            alt="Morshed Alom"
            className="w-52 md:w-60 lg:w-64 h-52 md:h-60 lg:h-64 object-contain rounded-4xl"
          />
        </div>
      </div>

      {/* Intro Badge */}
      <div className="bg-white px-6 py-2 rounded-full shadow-md border border-slate-300 inline-flex items-center gap-2 mb-8">
        <span className="text-[#FF5722] font-bold">Hey!</span>
        <span className="text-slate-900 font-bold italic">
          I&apos;m Morshed Alom
        </span>
      </div>

      {/* Main Heading */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-950 leading-tight text-center mb-6">
        I build <span className="text-black font-black">full-stack</span> stuff{" "}
        <br />
        that actually works!
      </h1>

      {/* Short Bio */}
      <p className="text-base sm:text-lg md:text-xl text-slate-700 max-w-2xl text-center mb-10 leading-relaxed font-semibold">
        Professional{" "}
        <span className="text-slate-950 font-bold underline decoration-accent-500 decoration-2 underline-offset-4">
          Full Stack Developer
        </span>{" "}
        turning complex problems into clean, working solutions. Code, bugs, and
        late-night coffee keep it all running.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-12">
        <ScrollLink
          to="contact"
          smooth={true}
          duration={1000}
          offset={-100}
          className="bg-slate-950 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-lg hover:bg-slate-800 hover:-translate-y-1 transition-all cursor-pointer"
        >
          Contact me <ArrowRight size={20} />
        </ScrollLink>

        <a
          href="https://drive.google.com/file/d/1O18svolq_Q31KO2VZxbsJKhIloCeqX2e/view?usp=sharing"
          download
          className="group flex items-center gap-2 font-bold text-slate-800 hover:text-indigo-600 transition-colors"
        >
          <div className="p-3 bg-white rounded-xl shadow-md border border-slate-200 group-hover:border-indigo-500 transition-all">
            <Download size={20} className="text-slate-900" />
          </div>
          Download Resume
        </a>
      </div>

      {/* Social Links */}
      <div className="flex items-center justify-center gap-6">
        {[
          {
            Icon: Linkedin,
            hover: "hover:text-blue-600",
            url: "https://www.linkedin.com/in/morshed-alom/",
          },
          {
            Icon: Github,
            hover: "hover:text-black",
            url: "https://github.com/morshedalom5675",
          },
          { Icon: Twitter, hover: "hover:text-sky-400", url: "#" },
          {
            Icon: Facebook,
            hover: "hover:text-blue-700",
            url: "https://www.facebook.com/shekh.mojib.830159",
          },
        ].map(({ Icon, hover, url }, index) => (
          <a
            key={index}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-4 bg-white text-slate-900 rounded-2xl shadow-md border border-slate-200 ${hover} hover:shadow-xl hover:-translate-y-1 transition-all`}
          >
            <Icon size={24} strokeWidth={2.5} />
          </a>
        ))}
      </div>
    </section>
  );
};

export default Hero;
