import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, BookOpen } from "lucide-react";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-6 md:px-12 lg:px-24 bg-[var(--bg-soft)]"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-[var(--accent)] font-bold tracking-widest uppercase text-sm mb-2">
            My Background
          </h2>
          <h1 className="text-4xl font-black text-[var(--text-main)]">
            Education
          </h1>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-custom border border-gray-100 relative overflow-hidden"
        >
          {/* Decorative Icon */}
          <GraduationCap
            className="absolute -right-4 -bottom-4 text-gray-50"
            size={200}
          />

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
              <div>
                <h3 className="text-2xl font-black text-gray-900 leading-tight">
                  Alim (Higher Secondary)
                </h3>
                <div className="flex items-center gap-2 mt-2 text-[var(--accent)] font-bold">
                  <BookOpen size={18} />
                  <span>Humanities Group (Arts)</span>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-orange-50 text-[var(--accent)] px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap">
                <Calendar size={16} />
                2025 - Present (1st Year)
              </div>
            </div>

            <div className="space-y-6 text-gray-600">
              <div className="flex items-start gap-3">
                <MapPin size={22} className="text-gray-400 mt-1" />
                <div>
                  <span className="font-bold text-lg text-gray-800 block leading-none">
                    Noakhali Karamotiya Kamil Madrasah
                  </span>
                  <span className="text-gray-500">
                    Noakhali, Chittagong, Bangladesh
                  </span>
                </div>
              </div>

              <div className="p-6 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
                <p className="text-lg leading-relaxed">
                  I am currently pursuing my **Alim** (equivalent to HSC) in the
                  Humanities group. Beyond my traditional studies, I am deeply
                  passionate about technology and software development. I spend
                  my time bridging the gap between my academic learning and my
                  journey as a self-taught **Full-Stack Developer**.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
