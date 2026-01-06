import React from "react";
import { Element } from "react-scroll"; // এটি ইম্পোর্ট করতে হবে
import Hero from "../../Components/HomeComponents/Hero";
import About from "../../Components/HomeComponents/About";
import Skills from "../../Components/HomeComponents/Skills";
import Education from "../../Components/HomeComponents/Education";
import Projects from "../../Components/HomeComponents/Projects";
import Contact from "../../Components/HomeComponents/Contact";

const Home = () => {
  return (
    <div>
      {/* ১. Hero সেকশনকে 'hero' নাম দিন */}
      <Element name="hero">
        <Hero />
      </Element>

      {/* ২. About সেকশনকে 'about' নাম দিন */}
      <Element name="about">
        <About />
      </Element>

      {/* ৩. Skills সেকশনকে 'skills' নাম দিন */}
      <Element name="skills">
        <Skills />
      </Element>

      {/* ৪. Education সেকশন (যদি নেভবারে লিঙ্ক না থাকে তবে নাম না দিলেও চলবে) */}
      <Element name="education">
        <Education />
      </Element>

      {/* ৫. Projects সেকশনকে 'projects' নাম দিন */}
      <Element name="projects">
        <Projects />
      </Element>

      {/* ৬. Contact সেকশনকে 'contact' নাম দিন */}
      <Element name="contact">
        <Contact />
      </Element>
    </div>
  );
};

export default Home;
