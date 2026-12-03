// Home page design for project 


import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [isGetStartedHovered, setIsGetStartedHovered] = useState(false);
  const [activeStep, setActiveStep] = useState(null);

  return (
    <div style={styles.topContainer}>
      {/* Background Elements */}
      <div style={styles.backgroundCircles}>
        <div style={styles.circle1}></div>
        <div style={styles.circle2}></div>
        <div style={styles.circle3}></div>
      </div>
      
      {/* Main Layout */}
      <div style={styles.layoutContainer}>
        
        {/* Left Side - Brand & Description */}
        <div style={styles.leftPanel}>
          {/* Logo */}
          <div style={styles.logoContainer}>
            <div style={styles.logoIcon}>🎨</div>
            <h1 style={styles.logoText}>
              <span style={styles.logoGradient}>Cap2</span>
              <span style={styles.logoNormal}>Speak</span>
            </h1>
            <div style={styles.tagline}>
              Where Visuals Meet Words
            </div>
          </div>

          {/* Main Heading */}
          <h2 style={styles.mainHeading}>
            Transform Your Images into <span style={styles.highlight}>Captivating Stories</span>
          </h2>
          
          {/* Description */}
          <p style={styles.description}>
            Our advanced AI understands the context, emotions, and details in your images 
            to generate meaningful, creative, and engaging captions automatically.
          </p>

          {/* Quick Features */}
          <div style={styles.quickFeatures}>
            <div style={styles.featureBadge}>
              <span style={styles.badgeIcon}>⚡</span>
              <span>Instant Generation</span>
            </div>
            <div style={styles.featureBadge}>
              <span style={styles.badgeIcon}>🎭</span>
              <span>Creative & Varied</span>
            </div>
            <div style={styles.featureBadge}>
              <span style={styles.badgeIcon}>🔍</span>
              <span>Context-Aware</span>
            </div>
          </div>
        </div>

        {/* Right Side - Interactive Elements */}
        <div style={styles.rightPanel}>
          
          {/* Workflow Steps */}
          <div style={styles.workflowContainer}>
            <h3 style={styles.workflowTitle}>🚀 How It Works</h3>
            <div style={styles.stepsContainer}>
              {[
                { number: 1, icon: '📤', title: 'Upload', desc: 'Drag & drop your image' },
                { number: 2, icon: '🧠', title: 'Process', desc: 'AI analyzes context & emotions' },
                { number: 3, icon: '✨', title: 'Create', desc: 'Get creative captions' }
              ].map((step, index) => (
                <div 
                  key={step.number}
                  style={{
                    ...styles.stepCard,
                    transform: activeStep === index ? 'translateY(-5px)' : 'translateY(0)',
                    borderColor: activeStep === index ? '#667eea' : 'rgba(255,255,255,0.1)',
                  }}
                  onMouseEnter={() => setActiveStep(index)}
                  onMouseLeave={() => setActiveStep(null)}
                >
                  <div style={styles.stepHeader}>
                    <span style={styles.stepIcon}>{step.icon}</span>
                    <div style={styles.stepNumber}>{step.number}</div>
                  </div>
                  <h4 style={styles.stepTitle}>{step.title}</h4>
                  <p style={styles.stepDesc}>{step.desc}</p>
                  {index < 2 && (
                    <div style={styles.stepArrow}>
                      <div style={styles.arrowLine}></div>
                      <span style={styles.arrowIcon}>→</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div style={styles.ctaContainer}>
            <div style={styles.ctaContent}>
              <h3 style={styles.ctaTitle}>Ready to Begin?</h3>
              <p style={styles.ctaSubtitle}>
                Upload your images and generate amazing captions instantly
              </p>
              
              <Link 
                to="/upload"
                style={{
                  ...styles.ctaButton,
                  transform: isGetStartedHovered ? 'scale(1.05)' : 'scale(1)',
                  boxShadow: isGetStartedHovered 
                    ? '0 15px 30px rgba(102, 126, 234, 0.4)' 
                    : '0 8px 16px rgba(0, 0, 0, 0.2)',
                }}
                onMouseEnter={() => setIsGetStartedHovered(true)}
                onMouseLeave={() => setIsGetStartedHovered(false)}
              >
                <span style={styles.buttonIcon}>🚀</span>
                Get Started Instantly!
              </Link>

              {/* Trust Indicators */}
              <div style={styles.trustIndicators}>
                <div style={styles.trustItem}>
                  <span style={styles.trustIcon}>🔒</span>
                  <span>Privacy First</span>
                </div>
                <div style={styles.trustItem}>
                  <span style={styles.trustIcon}>🎯</span>
                  <span>99.9% Accurate</span>
                </div>
                <div style={styles.trustItem}>
                  <span style={styles.trustIcon}>⚡</span>
                  <span>Real-time</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer style={styles.footer}>
            <div style={styles.footerDivider}></div>
            <p style={styles.footerText}>
              Perfect for Social Media, Bloggers, Photographers, and Content Creators
            </p>
            <div style={styles.socialIcons}>
              {['📱', '📷', '💼', '🎨'].map((icon, index) => (
                <span 
                  key={index} 
                  style={styles.socialIcon}
                >
                  {icon}
                </span>
              ))}
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

// Animation styles
const floatAnimation = {
  animationName: 'float',
  animationDuration: '20s',
  animationIterationCount: 'infinite',
  animationTimingFunction: 'ease-in-out'
};

const pulseAnimation = {
  animationName: 'pulse',
  animationDuration: '2s',
  animationIterationCount: 'infinite',
  animationTimingFunction: 'ease-in-out'
};

const styles = {
  // Main Container
  topContainer: {
    minHeight: '100vh',
    height: '100vh',
    overflow: 'hidden',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
    position: 'relative',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  backgroundCircles: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  
  circle1: {
    position: 'absolute',
    width: '400px',
    height: '400px',
    top: '-100px',
    right: '-100px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%)',
    ...floatAnimation,
    animationDelay: '0s',
  },
  
  circle2: {
    position: 'absolute',
    width: '300px',
    height: '300px',
    bottom: '-100px',
    left: '-50px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(118, 75, 162, 0.1) 0%, transparent 70%)',
    ...floatAnimation,
    animationDelay: '5s',
  },
  
  circle3: {
    position: 'absolute',
    width: '200px',
    height: '200px',
    top: '20%',
    left: '20%',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, transparent 70%)',
    ...floatAnimation,
    animationDelay: '10s',
  },
  
  // Layout
  layoutContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.2fr',
    gap: '3rem',
    maxWidth: '1400px',
    width: '95%',
    height: '90vh',
    position: 'relative',
    zIndex: 2,
  },
  
  // Left Panel
  leftPanel: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: '2rem',
    color: 'white',
  },
  
  logoContainer: {
    marginBottom: '2rem',
  },
  
  logoIcon: {
    fontSize: '3rem',
    marginBottom: '0.5rem',
    opacity: 0.9,
  },
  
  logoText: {
    fontSize: '3.5rem',
    fontWeight: 900,
    margin: '0 0 0.5rem 0',
    letterSpacing: '-1px',
  },
  
  logoGradient: {
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  },
  
  logoNormal: {
    color: 'white',
  },
  
  tagline: {
    fontSize: '1.1rem',
    color: '#cbd5e1',
    opacity: 0.9,
  },
  
  mainHeading: {
    fontSize: '2.8rem',
    fontWeight: 800,
    lineHeight: 1.2,
    margin: '0 0 1.5rem 0',
    background: 'linear-gradient(45deg, #fff 0%, #a5b4fc 100%)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  },
  
  highlight: {
    background: 'linear-gradient(45deg, #ff6b6b, #ffd93d)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  },
  
  description: {
    fontSize: '1.1rem',
    lineHeight: 1.6,
    color: '#cbd5e1',
    marginBottom: '2rem',
    maxWidth: '90%',
  },
  
  quickFeatures: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
    marginTop: '1rem',
  },
  
  featureBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '0.6rem 1rem',
    borderRadius: '50px',
    fontSize: '0.9rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  
  badgeIcon: {
    fontSize: '1rem',
  },
  
  // Right Panel
  rightPanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    padding: '2rem',
  },
  
  workflowContainer: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '2rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  
  workflowTitle: {
    fontSize: '1.8rem',
    fontWeight: 700,
    color: 'white',
    margin: '0 0 1.5rem 0',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  
  stepsContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
  },
  
  stepCard: {
    flex: 1,
    position: 'relative',
    background: 'rgba(255, 255, 255, 0.03)',
    padding: '1.5rem',
    borderRadius: '15px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    minHeight: '180px',
  },
  
  stepHeader: {
    position: 'relative',
    display: 'inline-block',
    marginBottom: '1rem',
  },
  
  stepIcon: {
    fontSize: '2.5rem',
    display: 'block',
  },
  
  stepNumber: {
    position: 'absolute',
    top: '-10px',
    right: '-10px',
    background: '#667eea',
    color: 'white',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.9rem',
    fontWeight: 'bold',
  },
  
  stepTitle: {
    color: 'white',
    fontSize: '1.3rem',
    fontWeight: 600,
    margin: '0 0 0.5rem 0',
  },
  
  stepDesc: {
    color: '#cbd5e1',
    fontSize: '0.85rem',
    margin: 0,
    opacity: 0.9,
  },
  
  stepArrow: {
    position: 'absolute',
    top: '50%',
    right: '-2rem',
    transform: 'translateY(-50%)',
    display: 'flex',
    alignItems: 'center',
  },
  
  arrowLine: {
    width: '1.5rem',
    height: '2px',
    background: 'rgba(255, 255, 255, 0.3)',
  },
  
  arrowIcon: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: '1.2rem',
  },
  
  // CTA Container
  ctaContainer: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '2.5rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    textAlign: 'center',
  },
  
  ctaContent: {
    maxWidth: '500px',
    margin: '0 auto',
  },
  
  ctaTitle: {
    fontSize: '2rem',
    fontWeight: 700,
    color: 'white',
    margin: '0 0 0.5rem 0',
  },
  
  ctaSubtitle: {
    color: '#cbd5e1',
    fontSize: '1rem',
    marginBottom: '2rem',
    lineHeight: 1.5,
  },
  
  ctaButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '1rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '1.2rem 3rem',
    borderRadius: '50px',
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: '1.2rem',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    border: 'none',
    cursor: 'pointer',
    marginBottom: '2rem',
  },
  
  buttonIcon: {
    fontSize: '1.3rem',
  },
  
  trustIndicators: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1.5rem',
    flexWrap: 'wrap',
  },
  
  trustItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#94a3b8',
    fontSize: '0.9rem',
  },
  
  trustIcon: {
    fontSize: '1rem',
  },
  
  // Footer
  footer: {
    marginTop: 'auto',
    textAlign: 'center',
  },
  
  footerDivider: {
    height: '1px',
    background: 'rgba(255, 255, 255, 0.1)',
    margin: '0 0 1rem 0',
  },
  
  footerText: {
    color: '#94a3b8',
    fontSize: '0.9rem',
    margin: '0 0 1rem 0',
  },
  
  socialIcons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1.5rem',
  },
  
  socialIcon: {
    fontSize: '1.2rem',
    opacity: 0.7,
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
};

// Add keyframes to document head dynamically
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes float {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33% { transform: translate(30px, -30px) scale(1.05); }
      66% { transform: translate(-20px, 20px) scale(0.95); }
    }
    
    @keyframes pulse {
      0%, 100% { opacity: 0.8; }
      50% { opacity: 1; }
    }
    
    @keyframes slideIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    html, body {
      height: 100%;
      overflow: hidden;
    }
    
    #root {
      height: 100%;
    }
    
    .step-card:hover {
      transform: translateY(-5px);
      border-color: #667eea;
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    }
    
    .social-icon:hover {
      opacity: 1;
      transform: translateY(-2px);
    }
    
    .cta-button:hover {
      background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
    }
    
    .feature-badge:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.2);
    }
  `;
  document.head.appendChild(style);
}

export default Home;