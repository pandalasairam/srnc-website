import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  onContactClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  return (
    <section className="hero-section">
      <motion.div 
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          Welcome to <br /><span className="highlight">SRN Consultancy</span>
        </motion.h1>
        <motion.p 
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          We help beginner businesses adapt to AI, increasing productivity and reducing manual work.
        </motion.p>
        
        <motion.div 
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <motion.button 
            className="btn btn-primary"
            whileHover={{ y: -10, boxShadow: "0px 10px 20px rgba(0, 255, 255, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={onContactClick}
          >
            Get Started
          </motion.button>
          <motion.button 
            className="btn btn-secondary"
            whileHover={{ y: -10, boxShadow: "0px 10px 20px rgba(255, 255, 255, 0.1)" }}
            whileTap={{ scale: 0.95 }}
            onClick={onContactClick}
          >
            Our Services
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
