import React from "react";
import { motion } from "framer-motion";
import { Code, Server, Wrench, Layers } from "lucide-react";
import RotatingSkills from "./RotatingSkills";


const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend",
      icon: <Layers className="text-blue-500" size={20} />,
      skills: "React, Next.js, Tailwind CSS, DaisyUI, HTML5, CSS3",
    },
    {
      category: "Backend",
      icon: <Server className="text-green-500" size={20} />,
      skills: "Node.js, Express.js, MongoDB (MERN)",
    },
    {
      category: "Languages",
      icon: <Code className="text-yellow-500" size={20} />,
      skills: "JavaScript (ES6+), HTML, CSS",
    },
    {
      category: "Tools & DevOps",
      icon: <Wrench className="text-orange-500" size={20} />,
      skills: "Git & GitHub, Firebase, Netlify, Vercel, Figma, VS Code",
    },
  ];

  // Animation variants for side-reveal
  const rowVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
    }),
  };

  return (
    <div>
      <section
        id="skills"
        className="py-24 px-6 md:px-12 lg:px-24 bg-[var(--bg-soft)] overflow-hidden"
      >
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-12 text-left"
          >
            <h2 className="text-[var(--accent)] font-bold tracking-widest uppercase text-sm mb-2">
              My Stack
            </h2>
            <h1 className="text-3xl md:text-4xl font-black text-[var(--text-main)]">
              Skills & Technologies
            </h1>
          </motion.div>

          {/* Desktop Table View (Hidden on mobile) */}
          <div className="hidden md:block bg-white rounded-[2.5rem] shadow-custom border border-gray-100 overflow-hidden">
            <table className="table w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="py-6 px-8 text-sm uppercase text-gray-400">
                    Category
                  </th>
                  <th className="py-6 px-8 text-sm uppercase text-gray-400">
                    Skills
                  </th>
                </tr>
              </thead>
              <tbody>
                {skillCategories.map((item, index) => (
                  <motion.tr
                    key={index}
                    custom={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={rowVariants}
                    className="border-b border-gray-50 hover:bg-gray-50/30 transition-colors group"
                  >
                    <td className="py-8 px-8 align-top">
                      <div className="flex items-center gap-3 font-bold text-gray-800 text-lg">
                        <div className="p-2 bg-white rounded-xl shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">
                          {item.icon}
                        </div>
                        {item.category}
                      </div>
                    </td>
                    <td className="py-8 px-8 text-gray-600 text-lg leading-relaxed">
                      {item.skills}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View (Shown only on mobile) */}
          <div className="md:hidden space-y-4">
            {skillCategories.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-3 font-bold text-gray-900">
                  <div className="p-2 bg-gray-50 rounded-lg">{item.icon}</div>
                  {item.category}
                </div>
                <p className="text-gray-600 text-[15px] leading-relaxed ml-11">
                  {item.skills}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Progress Bars (Graphical Representation) */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                label: "Frontend Mastery",
                value: 90,
                color: "progress-warning",
              },
              {
                label: "Backend Development",
                value: 80,
                color: "progress-neutral",
              },
            ].map((bar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="space-y-3 bg-white p-6 rounded-2xl border border-gray-50 shadow-sm"
              >
                <div className="flex justify-between font-bold text-xs uppercase text-gray-500">
                  <span>{bar.label}</span>
                  <span>{bar.value}%</span>
                </div>
                <progress
                  className={`progress ${bar.color} w-full h-2`}
                  value={bar.value}
                  max="100"
                ></progress>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <RotatingSkills />
    </div>
  );
};

export default Skills;
