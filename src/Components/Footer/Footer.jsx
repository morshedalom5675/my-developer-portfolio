import React from "react";
import { Github, Facebook, Linkedin, Twitter, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] pt-16 pb-8 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-12">
          {/* Logo & Slogan */}
          <div className="text-center md:text-left space-y-2">
            <h3 className="text-3xl font-black tracking-tighter text-white">
              MORSHED<span className="text-[var(--accent)]">.</span>
            </h3>
            <p className="text-gray-400 text-sm max-w-[250px]">
              Crafting digital experiences with code and creativity.
            </p>
          </div>

          {/* Social Links with hover effect */}
          <div className="flex items-center gap-5">
            {[
              {
                icon: <Github size={20} />,
                url: "https://github.com/morshedalom5675",
              },
              {
                icon: <Linkedin size={20} />,
                url: "https://www.linkedin.com/in/morshed-alom/",
              },
              {
                icon: <Facebook size={20} />,
                url: "https://www.facebook.com/shekh.mojib.830159",
              },
              { icon: <Twitter size={20} />, url: "#" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.url}
                className="p-4 bg-[#262626] hover:bg-[var(--accent)] text-gray-300 hover:text-white rounded-2xl transition-all duration-300 shadow-xl border border-white/5"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Divider with slight glow */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm font-medium">
          <p>
            © {currentYear}{" "}
            <span className="text-gray-300 font-bold">Morshed Alam</span>. All
            rights reserved.
          </p>

          <p className="flex items-center gap-2">
            Made with{" "}
            <Heart
              size={16}
              className="text-[var(--accent)] fill-[var(--accent)]"
            />{" "}
            by
            <span className="text-gray-300 border-b border-[var(--accent)]">
              Morshed
            </span>
          </p>

          <div className="flex gap-6 italic">
            <span className="hover:text-white cursor-default transition-colors">
              React
            </span>
            <span className="hover:text-white cursor-default transition-colors">
              Tailwind
            </span>
            <span className="hover:text-white cursor-default transition-colors">
              DaisyUI
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
