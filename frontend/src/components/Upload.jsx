import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Result from "./Result";
import Loader from "./Loader";

const ImageCaptionGenerator = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [bool, setBool] = useState(false);
  const [name, setName] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [buttonPulse, setButtonPulse] = useState(false);

  const handleImageChange = (event) => {
    const img = event.target.files[0];
    if (img) {
      setSelectedFile(img);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        // Trigger pulse animation when image is selected
        setButtonPulse(true);
        setTimeout(() => setButtonPulse(false), 1000);
      };
      reader.readAsDataURL(img);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        setButtonPulse(true);
        setTimeout(() => setButtonPulse(false), 1000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateCaption = (event) => {
    if (selectedFile) {
      setBool(true);
    } else {
      window.alert("Please select an image first");
    }
  };

  const fetchUser = async () => {
    try {
      const url = `http://localhost:8000/fetchnotes`;
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "token": localStorage.getItem('token')
        }
      });

      const json = await response.json();
      setName(json.firstname);
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  }

  useEffect(() => {
    if (localStorage.getItem('token')) {
      fetchUser();
    }
  }, []);

  return (
    <>
      {!bool && (
        <div style={styles.container}>
          {/* Animated Background matching home page */}
          <div style={styles.backgroundCircles}>
            <div style={styles.circle1}></div>
            <div style={styles.circle2}></div>
            <div style={styles.circle3}></div>
          </div>
          
          {/* Floating Particles */}
          <div style={styles.floatingParticles}>
            {[...Array(12)].map((_, i) => (
              <div 
                key={i} 
                style={{
                  ...styles.particle,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${15 + Math.random() * 10}s`,
                }}
              />
            ))}
          </div>
          
          {/* Header */}
          <header style={styles.header}>
            <div style={styles.logo}>
              <span style={styles.logoIcon}>🎨</span>
              <h1 style={styles.logoText}>
                <span style={styles.logoGradient}>Cap2</span>
                <span style={styles.logoNormal}>Speak</span>
              </h1>
            </div>
            <div style={styles.userGreeting}>
              {localStorage.getItem('token') ? (
                <div style={styles.greetingContainer}>
                  <span style={styles.wave}>👋</span>
                  <div>
                    <h2 style={styles.greeting}>Hello, {name}</h2>
                    <p style={styles.subGreeting}>Ready to transform your images!</p>
                  </div>
                </div>
              ) : (
                <h2 style={styles.greeting}>Welcome to Cap2Speak</h2>
              )}
            </div>
          </header>

          <main style={styles.main}>
            {/* Left Panel - Upload & Preview */}
            <div style={styles.leftPanel}>
              <div style={styles.uploadCard}>
                <h2 style={styles.cardTitle}>Upload Your Image</h2>
                <p style={styles.cardSubtitle}>
                  Let Images Speak • Upload an Image to Generate Captivating Captions!
                </p>
                
                {/* Upload Area */}
                <div 
                  className="upload-area"
                  style={{
                    ...styles.uploadArea,
                    borderColor: isDragging ? '#667eea' : 'rgba(255, 255, 255, 0.2)',
                    backgroundColor: isDragging ? 'rgba(102, 126, 234, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                  }}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <label 
                    htmlFor="file-upload" 
                    style={styles.uploadLabel}
                  >
                    <div style={styles.uploadIconContainer}>
                      <span style={styles.uploadIcon}>📁</span>
                      <div style={styles.uploadPlus}>+</div>
                    </div>
                    <p style={styles.uploadText}>
                      {selectedFile ? 'Change Image' : 'Drag & Drop or Click to Upload'}
                    </p>
                    <p style={styles.uploadHint}>PNG, JPG, JPEG up to 5MB</p>
                    {selectedFile && (
                      <div style={styles.selectedFile}>
                        <span style={styles.fileIcon}>📷</span>
                        <span style={styles.fileName}>{selectedFile.name}</span>
                      </div>
                    )}
                  </label>
                  <input
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={{ display: 'none' }}
                  />
                </div>

                {/* Preview */}
                {preview && (
                  <div style={styles.previewContainer}>
                    <div style={styles.previewHeader}>
                      <h3 style={styles.previewTitle}>Image Preview</h3>
                      <button 
                        onClick={() => {
                          setSelectedFile(null);
                          setPreview("");
                        }}
                        style={styles.removeButton}
                      >
                        ✕
                      </button>
                    </div>
                    <div style={styles.imageWrapper}>
                      <img 
                        src={preview} 
                        alt="Preview" 
                        style={styles.previewImage}
                      />
                      <div style={styles.imageOverlay}>
                        <span style={styles.overlayIcon}>👁️</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Generate Button */}
                <div style={styles.buttonContainer}>
                  <button 
                    onClick={handleGenerateCaption}
                    disabled={!selectedFile}
                    style={{
                      ...styles.generateButton,
                      ...(selectedFile ? styles.generateButtonActive : {}),
                      ...(buttonPulse ? styles.buttonPulse : {}),
                    }}
                  >
                    <span style={styles.buttonIcon}>✨</span>
                    Generate Caption
                    <span style={styles.buttonArrow}>→</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Panel - Features & Info */}
            <div style={styles.rightPanel}>
              <div style={styles.featuresCard}>
                <h2 style={styles.featuresTitle}>Why Choose Cap2Speak?</h2>
                
                <div style={styles.featuresGrid}>
                  <div style={styles.featureCard}>
                    <div style={styles.featureIconWrapper}>
                      <span style={styles.featureIcon}>⚡</span>
                    </div>
                    <div style={styles.featureContent}>
                      <h4 style={styles.featureTitle}>Fast & Accurate</h4>
                      <p style={styles.featureDesc}>Get captions in seconds with high accuracy</p>
                    </div>
                  </div>

                  <div style={styles.featureCard}>
                    <div style={styles.featureIconWrapper}>
                      <span style={styles.featureIcon}>🤖</span>
                    </div>
                    <div style={styles.featureContent}>
                      <h4 style={styles.featureTitle}>Advanced AI</h4>
                      <p style={styles.featureDesc}>Powered by cutting-edge AI technology</p>
                    </div>
                  </div>

                  <div style={styles.featureCard}>
                    <div style={styles.featureIconWrapper}>
                      <span style={styles.featureIcon}>🎨</span>
                    </div>
                    <div style={styles.featureContent}>
                      <h4 style={styles.featureTitle}>Creative Captions</h4>
                      <p style={styles.featureDesc}>Unique and engaging caption variations</p>
                    </div>
                  </div>

                  <div style={styles.featureCard}>
                    <div style={styles.featureIconWrapper}>
                      <span style={styles.featureIcon}>🔒</span>
                    </div>
                    <div style={styles.featureContent}>
                      <h4 style={styles.featureTitle}>Privacy First</h4>
                      <p style={styles.featureDesc}>Your images are processed securely</p>
                    </div>
                  </div>

                  <div style={styles.featureCard}>
                    <div style={styles.featureIconWrapper}>
                      <span style={styles.featureIcon}>📱</span>
                    </div>
                    <div style={styles.featureContent}>
                      <h4 style={styles.featureTitle}>Social Ready</h4>
                      <p style={styles.featureDesc}>Perfect for all social media platforms</p>
                    </div>
                  </div>

                  <div style={styles.featureCard}>
                    <div style={styles.featureIconWrapper}>
                      <span style={styles.featureIcon}>🎯</span>
                    </div>
                    <div style={styles.featureContent}>
                      <h4 style={styles.featureTitle}>Context-Aware</h4>
                      <p style={styles.featureDesc}>Understands emotions and context</p>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div style={styles.statsContainer}>
                  <div style={styles.statItem}>
                    <div style={styles.statNumber}>99%</div>
                    <div style={styles.statLabel}>Accuracy</div>
                  </div>
                  <div style={styles.statItem}>
                    <div style={styles.statNumber}>2s</div>
                    <div style={styles.statLabel}>Average Time</div>
                  </div>
                  <div style={styles.statItem}>
                    <div style={styles.statNumber}>5⭐</div>
                    <div style={styles.statLabel}>User Rating</div>
                  </div>
                </div>
              </div>

              {/* Tips */}
              <div style={styles.tipsCard}>
                <h3 style={styles.tipsTitle}>💡 Tips for Best Results</h3>
                <ul style={styles.tipsList}>
                  <li style={styles.tipItem}>Use high-quality, clear images</li>
                  <li style={styles.tipItem}>Include recognizable subjects</li>
                  <li style={styles.tipItem}>Avoid blurry or dark images</li>
                  <li style={styles.tipItem}>Try different image types</li>
                </ul>
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer style={styles.footer}>
            <div style={styles.footerDivider}></div>
            <p style={styles.footerText}>
              Perfect for Social Media, Bloggers, Photographers, and Content Creators
            </p>
            <div style={styles.footerIcons}>
              {['📷', '📱', '💼', '🎨', '✨'].map((icon, index) => (
                <span key={index} style={styles.footerIcon}>
                  {icon}
                </span>
              ))}
            </div>
          </footer>
        </div>
      )}

      {bool && <Result img={selectedFile} />}
    </>
  );
};

// Animation keyframes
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

const pulseOnceAnimation = {
  animationName: 'pulseOnce',
  animationDuration: '1s',
  animationIterationCount: '1',
  animationTimingFunction: 'ease-in-out'
};

const particleFloat = {
  animationName: 'particleFloat',
  animationIterationCount: 'infinite',
  animationTimingFunction: 'linear'
};

const styles = {
  // Main Container - Matches home page gradient
  container: {
    minHeight: '100vh',
    height: '100vh',
    overflow: 'auto',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    position: 'relative',
    color: 'white',
  },

  backgroundCircles: {
    position: 'fixed',
    width: '100%',
    height: '100%',
    zIndex: 0,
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

  floatingParticles: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },

  particle: {
    position: 'absolute',
    width: '3px',
    height: '3px',
    background: 'rgba(255, 255, 255, 0.2)',
    borderRadius: '50%',
    ...particleFloat,
  },

  // Header
  header: {
    position: 'relative',
    zIndex: 10,
    padding: '1.5rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexShrink: 0,
  },

  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },

  logoIcon: {
    fontSize: '2.5rem',
    ...pulseAnimation,
  },

  logoText: {
    fontSize: '2rem',
    fontWeight: 700,
    margin: 0,
    letterSpacing: '-0.5px',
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

  userGreeting: {
    textAlign: 'right',
  },

  greetingContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },

  wave: {
    fontSize: '2rem',
    animation: 'wave 2s infinite',
  },

  greeting: {
    fontSize: '1.5rem',
    color: 'white',
    margin: '0 0 0.25rem 0',
    fontWeight: 600,
  },

  subGreeting: {
    fontSize: '0.9rem',
    color: '#cbd5e1',
    margin: 0,
    opacity: 0.8,
  },

  // Main Layout
  main: {
    position: 'relative',
    zIndex: 5,
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2rem',
    padding: '0 2rem',
    maxWidth: '1400px',
    margin: '0 auto',
    minHeight: 'calc(100vh - 200px)',
  },

  // Left Panel
  leftPanel: {
    display: 'flex',
    alignItems: 'center',
  },

  uploadCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '2.5rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    width: '100%',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
  },

  cardTitle: {
    fontSize: '2rem',
    color: 'white',
    margin: '0 0 0.5rem 0',
    fontWeight: 700,
    background: 'linear-gradient(45deg, #fff 0%, #a5b4fc 100%)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  },

  cardSubtitle: {
    fontSize: '1rem',
    color: '#cbd5e1',
    margin: '0 0 2rem 0',
    lineHeight: 1.5,
    opacity: 0.9,
  },

  // Upload Area
  uploadArea: {
    border: '2px dashed rgba(255, 255, 255, 0.2)',
    borderRadius: '15px',
    padding: '3rem 2rem',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginBottom: '1.5rem',
  },

  uploadLabel: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    cursor: 'pointer',
  },

  uploadIconContainer: {
    position: 'relative',
    marginBottom: '1.5rem',
  },

  uploadIcon: {
    fontSize: '3rem',
    color: '#a5b4fc',
    opacity: 0.9,
  },

  uploadPlus: {
    position: 'absolute',
    top: '-5px',
    right: '-5px',
    background: '#667eea',
    color: 'white',
    width: '25px',
    height: '25px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.2rem',
    fontWeight: 'bold',
  },

  uploadText: {
    fontSize: '1.1rem',
    color: 'white',
    fontWeight: 600,
    margin: '0 0 0.5rem 0',
  },

  uploadHint: {
    fontSize: '0.9rem',
    color: '#94a3b8',
    margin: 0,
  },

  selectedFile: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginTop: '1rem',
    padding: '0.75rem 1rem',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },

  fileIcon: {
    fontSize: '1.2rem',
  },

  fileName: {
    fontSize: '0.9rem',
    color: 'white',
    fontWeight: 500,
    opacity: 0.9,
  },

  // Preview
  previewContainer: {
    marginTop: '2rem',
  },

  previewHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },

  previewTitle: {
    fontSize: '1.2rem',
    color: 'white',
    fontWeight: 600,
    margin: 0,
  },

  removeButton: {
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    fontSize: '1rem',
    color: 'white',
    cursor: 'pointer',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    transition: 'all 0.2s ease',
  },

  imageWrapper: {
    position: 'relative',
    borderRadius: '12px',
    overflow: 'hidden',
    border: '2px solid #667eea',
  },

  previewImage: {
    width: '100%',
    height: '250px',
    objectFit: 'cover',
    display: 'block',
  },

  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(102, 126, 234, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },

  overlayIcon: {
    fontSize: '2rem',
    color: 'white',
  },

  // Generate Button
  buttonContainer: {
    marginTop: '2rem',
  },

  generateButton: {
    width: '100%',
    padding: '1.2rem 2rem',
    fontSize: '1.1rem',
    fontWeight: 700,
    background: 'rgba(255, 255, 255, 0.1)',
    color: '#94a3b8',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '50px',
    cursor: 'not-allowed',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
    transition: 'all 0.3s ease',
    letterSpacing: '0.5px',
  },

  generateButtonActive: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    cursor: 'pointer',
    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
    border: 'none',
  },

  buttonPulse: {
    animation: 'pulseOnce 1s ease-in-out',
  },

  buttonIcon: {
    fontSize: '1.3rem',
  },

  buttonArrow: {
    fontSize: '1.3rem',
    opacity: 0.9,
  },

  // Right Panel
  rightPanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },

  featuresCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '2.5rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
  },

  featuresTitle: {
    fontSize: '1.8rem',
    color: 'white',
    margin: '0 0 2rem 0',
    fontWeight: 700,
    textAlign: 'center',
    background: 'linear-gradient(45deg, #fff 0%, #a5b4fc 100%)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  },

  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1.5rem',
  },

  featureCard: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1rem',
    padding: '1.25rem',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'all 0.3s ease',
  },

  featureIconWrapper: {
    flexShrink: 0,
    width: '50px',
    height: '50px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  featureIcon: {
    fontSize: '1.5rem',
    color: 'white',
  },

  featureContent: {
    flex: 1,
  },

  featureTitle: {
    fontSize: '1rem',
    color: 'white',
    margin: '0 0 0.25rem 0',
    fontWeight: 600,
  },

  featureDesc: {
    fontSize: '0.85rem',
    color: '#cbd5e1',
    margin: 0,
    lineHeight: 1.4,
    opacity: 0.8,
  },

  // Stats
  statsContainer: {
    display: 'flex',
    justifyContent: 'space-around',
    marginTop: '3rem',
    padding: '1.5rem',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '15px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },

  statItem: {
    textAlign: 'center',
  },

  statNumber: {
    fontSize: '2rem',
    fontWeight: 700,
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    marginBottom: '0.25rem',
  },

  statLabel: {
    fontSize: '0.9rem',
    color: '#cbd5e1',
  },

  // Tips
  tipsCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '2rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
  },

  tipsTitle: {
    fontSize: '1.3rem',
    color: 'white',
    margin: '0 0 1.5rem 0',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },

  tipsList: {
    margin: 0,
    padding: 0,
    listStyle: 'none',
  },

  tipItem: {
    padding: '0.75rem 0',
    color: '#cbd5e1',
    fontSize: '0.95rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    alignItems: 'center',
  },

  // Footer
  footer: {
    position: 'relative',
    zIndex: 10,
    padding: '1.5rem 2rem',
    marginTop: '2rem',
    textAlign: 'center',
  },

  footerDivider: {
    height: '1px',
    background: 'rgba(255, 255, 255, 0.1)',
    margin: '0 auto 1rem',
    width: '80%',
  },

  footerText: {
    fontSize: '0.95rem',
    color: '#94a3b8',
    margin: '0 0 1rem 0',
  },

  footerIcons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1.5rem',
  },

  footerIcon: {
    fontSize: '1.5rem',
    opacity: 0.7,
    transition: 'all 0.3s ease',
  },
};

// Add CSS animations
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes float {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33% { transform: translate(20px, -20px) scale(1.05); }
      66% { transform: translate(-10px, 10px) scale(0.95); }
    }
    
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.8; transform: scale(1.05); }
    }
    
    @keyframes pulseOnce {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    
    @keyframes wave {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(20deg); }
      75% { transform: rotate(-10deg); }
    }
    
    @keyframes particleFloat {
      0% { transform: translateY(100vh) rotate(0deg); }
      100% { transform: translateY(-100vh) rotate(360deg); }
    }
    
    .upload-area:hover {
      border-color: #667eea !important;
      background-color: rgba(102, 126, 234, 0.15) !important;
      transform: translateY(-2px);
    }
    
    .image-wrapper:hover .image-overlay {
      opacity: 1;
    }
    
    .feature-card:hover {
      transform: translateY(-5px);
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(102, 126, 234, 0.3);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
    }
    
    .generate-button-active:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 30px rgba(102, 126, 234, 0.6) !important;
    }
    
    .remove-button:hover {
      background: rgba(255, 255, 255, 0.2);
    }
    
    .footer-icon:hover {
      opacity: 1;
      transform: translateY(-3px);
    }
    
    .tip-item:before {
      content: "→";
      margin-right: 0.75rem;
      color: #667eea;
      font-weight: bold;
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
    
    ::-webkit-scrollbar {
      width: 8px;
    }
    
    ::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.05);
    }
    
    ::-webkit-scrollbar-thumb {
      background: rgba(102, 126, 234, 0.5);
      border-radius: 4px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(102, 126, 234, 0.8);
    }
  `;
  document.head.appendChild(style);
}

export default ImageCaptionGenerator;