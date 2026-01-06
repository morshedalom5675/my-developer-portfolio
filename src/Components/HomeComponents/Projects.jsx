import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Link } from "react-router"; // বা react-router-dom

const Projects = () => {
  const projects = [
    {
      id: 1,
      name: "CleanTrack",
      image:
        "https://i.ibb.co.com/wrcLkpqc/screencapture-cleantrack-assignment-web-app-2026-01-05-15-45-54.png",
      tags: ["React", "Node.js", "MongoDB"],
      description: "A community-platform for our society .i hope this web Page very help ful",
    },
    {
      id: 2,
      name: "eTuitionBD",
      image:
        "https://i.ibb.co.com/nsSZZthK/screencapture-assignment11-for-tuition-web-app-2026-01-05-15-47-40.png",
      tags: ["React", "Node.js", "MongoDB"],
      description: "eTuitionBd A Comprehensive Tuition Management System .",
    },
    {
      id: 3,
      name: "GameHUB",
      image:
        "https://i.ibb.co.com/b5m8rkvB/screencapture-assignment-9-gamehub-web-app-2026-01-05-15-44-15.png",
      tags: ["React", "Node.js", "MongoDB"],
      description: "A modern GameHub platform with user authentication, game listing & dynamic UI",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h2 className="text-[var(--accent)] font-bold tracking-widest uppercase text-sm mb-2">
            My Work
          </h2>
          <h1 className="text-4xl md:text-5xl font-black text-[var(--text-main)]">
            Featured Projects
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-[var(--bg-soft)] rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm group"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden h-60">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <div className="bg-white p-3 rounded-full text-black hover:bg-[var(--accent)] hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-bold uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-gray-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">
                  {project.name}
                </h3>
                <p className="text-gray-600 mb-6 line-clamp-2">
                  {project.description}
                </p>

                {/* View Details Button - Requirement 9 অনুযায়ী */}
                <Link
                  to={`/projectDetails/${project.id}`}
                  className="inline-flex items-center gap-2 font-bold text-[var(--accent)] hover:gap-4 transition-all"
                >
                  View Details <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
