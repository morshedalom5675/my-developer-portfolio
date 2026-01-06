import React from "react";
import { motion } from "framer-motion";
import {
  User,
  MessageCircle,
  Code2,
  Heart,
  Palette,
  Target,
} from "lucide-react";
import myImage from "../../assets/image.png";

const About = () => {
  return (
    <section
      id="about"
      className="py-24 px-6 md:px-12 lg:px-24 bg-[var(--bg-soft)]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-[var(--accent)] font-bold tracking-widest uppercase text-sm mb-2">
            Introduction
          </h2>
          <h1 className="text-4xl md:text-5xl font-black text-[var(--text-main)]">
            A Bit About Me
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left: Image Box (4 columns) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            {/* Background Accent Element */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[var(--accent)] opacity-10 rounded-full blur-3xl"></div>

            <div className="relative rounded-[2.5rem] overflow-hidden border-8 border-white shadow-custom bg-white">
              <img
                src={myImage}
                alt="Morshed - Full Stack Developer"
                className="w-full h-auto min-h-[400px] object-cover"
              />
              {/* Overlay Tag */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-lg">
                <p className="text-sm font-bold text-gray-800 flex items-center gap-2">
                  <Target size={16} className="text-[var(--accent)]" />
                  Based in Bangladesh, working globally.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Content (7 columns) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-8"
          >
            {/* 1. Programming Journey */}
            <div>
              <h3 className="text-xl font-black text-[var(--text-main)] mb-3 flex items-center gap-2">
                <Code2 className="text-[var(--accent)]" /> My Programming
                Journey
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed font-medium">
                My journey into the world of web development started with a
                simple curiosity about how pixels on a screen turn into
                interactive experiences. What began as a hobby has now evolved
                into a career where I specialize in the{" "}
                <strong>MERN Stack</strong>. Over the years, I've transformed
                from a learner to a creator, building robust and scalable
                applications that solve real-world problems.
              </p>
            </div>

            {/* 2. Work I Enjoy */}
            <div>
              <h3 className="text-xl font-black text-[var(--text-main)] mb-3 flex items-center gap-2">
                <Heart className="text-[var(--accent)]" /> The Type of Work I
                Enjoy
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed font-medium">
                I thrive in the intersection of <strong>clean code</strong> and{" "}
                <strong>meaningful design</strong>. I love crafting intuitive
                user interfaces with Tailwind CSS and React, but I also enjoy
                the complexity of architecting secure backends. My goal is
                always to create digital products that are not only functional
                but also provide a delightful experience for every user.
              </p>
            </div>

            {/* 3. Personality & Hobbies */}
            <div>
              <h3 className="text-xl font-black text-[var(--text-main)] mb-3 flex items-center gap-2">
                <Palette className="text-[var(--accent)]" /> Personality &
                Hobbies
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed font-medium italic border-l-4 border-[var(--accent)] pl-4">
                "When I'm not debugging or writing documentation, you'll likely
                find me on the football field or exploring nature with my
                camera. I believe that a healthy balance between technical logic
                and creative hobbies like <strong>painting</strong> and{" "}
                <strong>sports</strong> keeps my mind sharp and my code fresh."
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn bg-[var(--accent)] hover:bg-[#d84a1d] text-white border-none rounded-2xl px-10 shadow-lg font-bold h-14"
              >
                <MessageCircle size={20} />
                Let's Collaborate
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-ghost bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-2xl px-10 font-bold h-14"
              >
                <User size={20} />
                My Portfolio
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
