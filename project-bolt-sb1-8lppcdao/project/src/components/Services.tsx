import React from 'react';
import { Palette, Code2, ShoppingCart, Zap, Shield, Wrench } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Palette,
      title: 'Custom Theme Development',
      description: 'Unique, responsive WordPress themes tailored to your brand and business needs.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Cross-browser Compatible']
    },
    {
      icon: Code2,
      title: 'Plugin Development',
      description: 'Custom WordPress plugins to extend functionality and meet specific requirements.',
      features: ['Custom Functionality', 'API Integration', 'Database Optimization', 'Security Focused']
    },
    {
      icon: ShoppingCart,
      title: 'WooCommerce Development',
      description: 'Complete e-commerce solutions with custom features and payment integrations.',
      features: ['Custom Shop Design', 'Payment Gateway', 'Inventory Management', 'Order Tracking']
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Speed up your WordPress site with advanced optimization techniques.',
      features: ['Page Speed Boost', 'Database Cleanup', 'Image Optimization', 'Caching Setup']
    },
    {
      icon: Shield,
      title: 'Security & Maintenance',
      description: 'Keep your WordPress site secure and up-to-date with regular maintenance.',
      features: ['Security Hardening', 'Regular Updates', 'Backup Solutions', 'Malware Removal']
    },
    {
      icon: Wrench,
      title: 'WordPress Migration',
      description: 'Seamless migration of your WordPress site to new hosting or domain.',
      features: ['Zero Downtime', 'Data Integrity', 'DNS Management', 'SSL Setup']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive WordPress solutions to power your digital presence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gray-50 p-8 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-blue-100"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="text-white" size={24} />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-2 text-gray-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;