import React from "react";

function SkillsValue() {
  return (
    <section id="skills" className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-purple-700 text-center mb-10">
          Skills & Values
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Skills Section */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-purple-700 mb-4">
              Technical Skills
            </h3>

            <ul className="space-y-2 text-gray-700">
              <li>✓ HTML5</li>
              <li>✓ CSS3</li>
              <li>✓ JavaScript</li>
              <li>✓ React.js</li>
              <li>✓ Tailwind CSS</li>
              <li>✓ Vite</li>
              <li>✓ Git & GitHub</li>
              <li>✓ Responsive Web Design</li>
            </ul>
          </div>

          {/* Values Section */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-purple-700 mb-4">
              Core Values
            </h3>

            <ul className="space-y-2 text-gray-700">
              <li>✓ Continuous Learning</li>
              <li>✓ Creativity</li>
              <li>✓ Problem Solving</li>
              <li>✓ Teamwork</li>
              <li>✓ Integrity</li>
              <li>✓ Adaptability</li>
              <li>✓ Attention to Detail</li>
              <li>✓ Growth Mindset</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default SkillsValue;