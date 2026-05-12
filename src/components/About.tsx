import React from 'react';
import { motion } from 'framer-motion';

interface AboutProps {
  onContactClick: () => void;
}

const About: React.FC<AboutProps> = ({ onContactClick }) => {
  return (
    <section className="about-section">
      <div className="about-container">
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2>We make AI accessible</h2>
          <p>
            At SRN Consultancy, we understand that AI can seem overwhelming for beginners. 
            That's why we focus on simplifying the process. We partner with businesses to 
            integrate AI seamlessly into their daily operations.
          </p>
          <p>
            Whether it's automating tedious manual work or creating dynamic content at scale, 
            our goal is to increase your productivity so you can focus on what you do best.
          </p>
          <motion.button 
            className="btn btn-primary mt-4"
            whileHover={{ y: -5, boxShadow: "0px 10px 20px rgba(0, 255, 255, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={onContactClick}
          >
            Learn More
          </motion.button>
        </motion.div>
        
        <motion.div 
          className="about-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="glass-panel">
            <h3>Boost Productivity</h3>
            <div className="stats">
              <div className="stat-item">
                <span className="stat-number">10x</span>
                <span className="stat-label">Faster Content</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">80%</span>
                <span className="stat-label">Less Manual Work</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">AI Availability</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
