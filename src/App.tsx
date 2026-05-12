import React, { useState } from 'react';
import FluidBackground from './components/FluidBackground';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Footer from './components/Footer';
import { X, Copy, Check } from 'lucide-react';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <div className="app-container">
      <FluidBackground />
      <div className="content-overlay">
        <header className="navbar">
          <div className="logo">SRN Consultancy</div>
          <nav>
            <a href="#">Home</a>
            <a href="#">Services</a>
            <a href="#">About</a>
            <button className="btn-nav" onClick={openModal}>Contact</button>
          </nav>
        </header>
        
        <main>
          <Hero onContactClick={openModal} />
          <About onContactClick={openModal} />
          <Services />
        </main>
        
        <Footer />
      </div>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/919392532757" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.711.927 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.082 19.165s-3.66-.014-5.132-.141l-2.812 1.583.568-2.62c-1.396-1.503-2.222-3.428-2.222-5.568 0-4.662 3.774-8.435 8.435-8.435s8.435 3.774 8.435 8.435-3.774 8.436-8.435 8.436z"/>
        </svg>
      </a>

      {/* Contact Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal} aria-label="Close">
              <X size={24} />
            </button>
            <h3>Get in Touch</h3>
            <p>Drop us a message and we'll get back to you shortly.</p>
            <div className="contact-details">
              <div className="contact-row">
                <span className="mail-id">hello@srnconsultancy.com</span>
                <button className="btn-icon" onClick={() => handleCopy('hello@srnconsultancy.com')} title="Copy Email">
                  {copiedText === 'hello@srnconsultancy.com' ? <Check size={20} color="#25d366" /> : <Copy size={20} />}
                </button>
              </div>
              <div className="contact-row">
                <span className="mail-id">+91 93925 32757</span>
                <button className="btn-icon" onClick={() => handleCopy('+91 93925 32757')} title="Copy Number">
                  {copiedText === '+91 93925 32757' ? <Check size={20} color="#25d366" /> : <Copy size={20} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
