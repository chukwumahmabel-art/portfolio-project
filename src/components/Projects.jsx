import React from "react";

function Projects() {
  return (
    <section id="projects" className="py-16 px-6">
      <h2 className="text-4xl font-bold text-purple-700 text-center mb-8">
        My Projects
      </h2>

      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-2xl font-bold mb-3">
          Portfolio Website
        </h3>

        <p className="text-gray-700">
          A responsive portfolio website built with React and Tailwind CSS
          to showcase my skills, projects, and contact information.
        </p>
      </div>
    </section>
  );
}

export default Projects;