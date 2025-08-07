import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'WordPress Core',
      skills: [
        { name: 'WordPress Development', level: 95 },
        { name: 'Theme Development', level: 90 },
        { name: 'Plugin Development', level: 88 },
        { name: 'Custom Post Types', level: 92 }
      ]
    },
    {
      title: 'Frontend Technologies',
      skills: [
        { name: 'HTML5 & CSS3', level: 95 },
        { name: 'JavaScript', level: 85 },
        { name: 'React.js', level: 80 },
        { name: 'Tailwind CSS', level: 90 }
      ]
    },
    {
      title: 'Backend & Database',
      skills: [
        { name: 'PHP', level: 90 },
        { name: 'MySQL', level: 85 },
        { name: 'REST API', level: 88 },
        { name: 'WP CLI', level: 82 }
      ]
    },
    {
      title: 'Tools & Platforms',
      skills: [
        { name: 'Git & GitHub', level: 88 },
        { name: 'WooCommerce', level: 92 },
        { name: 'Elementor', level: 85 },
        { name: 'ACF Pro', level: 90 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expertise across the full WordPress development stack
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 font-medium">{skill.name}</span>
                      <span className="text-blue-600 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Certifications & Achievements</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-blue-600 text-4xl mb-4">🏆</div>
              <h4 className="font-bold text-gray-900 mb-2">WordPress Certified Developer</h4>
              <p className="text-gray-600">Advanced WordPress Development Certification</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-blue-600 text-4xl mb-4">⭐</div>
              <h4 className="font-bold text-gray-900 mb-2">5-Star Freelancer</h4>
              <p className="text-gray-600">Top-rated on multiple freelancing platforms</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-blue-600 text-4xl mb-4">🚀</div>
              <h4 className="font-bold text-gray-900 mb-2">Performance Expert</h4>
              <p className="text-gray-600">Specialized in WordPress speed optimization</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;