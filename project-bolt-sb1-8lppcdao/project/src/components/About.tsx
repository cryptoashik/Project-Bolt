import React from 'react';
import { Code, Users, Award, Clock } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Code, label: 'Projects Completed', value: '150+' },
    { icon: Users, label: 'Happy Clients', value: '80+' },
    { icon: Award, label: 'Years Experience', value: '5+' },
    { icon: Clock, label: 'Hours Coded', value: '10K+' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passionate WordPress developer dedicated to creating exceptional digital experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Hi, I'm Ashik - Your WordPress Expert
            </h3>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                With over 5 years of experience in WordPress development, I specialize in 
                creating custom themes, developing powerful plugins, and building scalable 
                WordPress solutions that drive business growth.
              </p>
              <p>
                My expertise spans from simple blog setups to complex e-commerce platforms, 
                membership sites, and enterprise-level WordPress applications. I'm passionate 
                about clean code, user experience, and delivering projects that exceed expectations.
              </p>
              <p>
                When I'm not coding, you'll find me exploring the latest WordPress trends, 
                contributing to open-source projects, and helping fellow developers in the 
                WordPress community.
              </p>
            </div>

            <div className="mt-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">What I Do Best:</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Custom WordPress Theme Development
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Plugin Development & Customization
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  WooCommerce Development
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Performance Optimization
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  WordPress Security & Maintenance
                </li>
              </ul>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="text-white" size={24} />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;