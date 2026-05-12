import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Workflow, Video, FileText, Layout } from 'lucide-react';

const services = [
  {
    title: 'AI Voice Agents',
    description: 'Automate your customer support and interactions with natural-sounding AI voice agents.',
    icon: <Mic size={40} />,
  },
  {
    title: 'Automation Workflows',
    description: 'Streamline repetitive tasks and connect your apps to save hundreds of hours.',
    icon: <Workflow size={40} />,
  },
  {
    title: 'AI Ad Videos',
    description: 'Create highly engaging, conversion-focused video ads generated entirely by AI.',
    icon: <Video size={40} />,
  },
  {
    title: 'Content Creation',
    description: 'Scale your marketing with AI-driven blog posts, social media content, and copy.',
    icon: <FileText size={40} />,
  },
  {
    title: 'Website Creation',
    description: 'Build modern, conversion-optimized websites tailored to your business needs.',
    icon: <Layout size={40} />,
  },
];

const Services: React.FC = () => {
  return (
    <section className="services-section">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2>Our Services</h2>
        <p>Everything you need to adapt AI and scale your business</p>
      </motion.div>

      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div 
            key={index} 
            className="service-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ 
              y: -15, 
              boxShadow: "0px 15px 30px rgba(0, 255, 255, 0.2)",
              scale: 1.02
            }}
          >
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
