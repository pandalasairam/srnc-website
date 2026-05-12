import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <motion.div 
        className="footer-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="footer-brand">
          <h2>SRN Consultancy</h2>
          <p>Your partner in AI adaptation and business automation.</p>
        </div>
        
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <ul>
            <li><Mail size={16} /> hello@srnconsultancy.com</li>
            <li><Phone size={16} /> +91 93925 32757</li>
            <li><MapPin size={16} /> Sadasivapet, Telangana, India</li>
          </ul>
        </div>
      </motion.div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} SRN Consultancy. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
