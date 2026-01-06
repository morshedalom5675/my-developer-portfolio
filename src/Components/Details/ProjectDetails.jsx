import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Lightbulb,
  AlertTriangle,
} from "lucide-react";

const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/project.json") // আপনার JSON ফাইলের পাথ
      .then((res) => res.json())
      .then((data) => {
        const foundProject = data.find((p) => p.id === parseInt(id));
        setProject(foundProject);
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <div className="text-center py-20 font-bold">
        Loading Project Details...
      </div>
    );
  if (!project)
    return <div className="text-center py-20">Project not found!</div>;
console.log(project)
  return (
    <div className="min-h-screen bg-[var(--bg-soft)] py-28 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-[var(--accent)] mb-8 transition-colors font-bold"
        >
          <ArrowLeft size={20} /> Back to Projects
        </Link>

        {/* Image Section */}
        <div className="bg-white rounded-[3rem] p-4 shadow-sm border border-gray-100 overflow-hidden mb-12">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-auto rounded-[2.5rem]"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Information Section */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h1 className="text-4xl font-black text-gray-900 mb-6">
                {project.name}
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="p-8 bg-orange-50 rounded-3xl border-l-8 border-[var(--accent)]">
              <h3 className="text-xl font-bold flex items-center gap-2 mb-3">
                <AlertTriangle className="text-[var(--accent)]" /> Challenges
              </h3>
              <p className="text-gray-700">{project.challenges}</p>
            </div>

            <div className="p-8 bg-blue-50 rounded-3xl border-l-8 border-blue-500">
              <h3 className="text-xl font-bold flex items-center gap-2 mb-3">
                <Lightbulb className="text-blue-500" /> Future Plans
              </h3>
              <p className="text-gray-700">{project.improvements}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
              <h3 className="font-black mb-4 uppercase text-gray-400 text-sm">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="px-4 py-2 bg-gray-50 rounded-xl text-xs font-bold border"
                  >
                    #{s}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <a
                href={project.liveLink}
                target="_blank"
                className="flex items-center justify-center gap-2 w-full py-4 bg-[var(--accent)] text-white rounded-2xl font-bold shadow-lg"
              >
                Live Link <ExternalLink size={18} />
              </a>
              <a
                href={project.githubLink}
                target="_blank"
                className="flex items-center justify-center gap-2 w-full py-4 bg-black text-white rounded-2xl font-bold shadow-lg"
              >
                GitHub Repo <Github size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
