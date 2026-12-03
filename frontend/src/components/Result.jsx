import React, { useEffect, useState } from 'react'
import Loader from './Loader'
import { useSpeechSynthesis } from 'react-speech-kit'
import Upload from './Upload'
import { useNavigate } from 'react-router-dom'

const Result = (props) => {
  const [preview, setPreview] = useState()
  const [caption, setCaption] = useState("")
  const [tone, setTone] = useState("neutral")
  const [language, setLanguage] = useState("en")
  const [loading, setLoading] = useState(true)
  const { speak, voices, speaking, supported } = useSpeechSynthesis()
  const [goBack, setGoBack] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const [activeButton, setActiveButton] = useState(null)

  const navigate = useNavigate()

  // Disable scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => document.body.style.overflow = 'auto'
  }, [])

  const fetchCaption = async () => {
    setLoading(true)
    const formData = new FormData()
    formData.append('file', props.img)
    formData.append('tone', tone)
    formData.append('lang', language)

    const res = await fetch('http://localhost:5000/after', {
      method: 'POST',
      body: formData
    })

    const data = await res.json()
    setCaption(data.caption)
    setLoading(false)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(caption)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  useEffect(() => {
    if (props.img) {
      setPreview(URL.createObjectURL(props.img))
      fetchCaption()
    }
  }, [props.img, tone, language])

  // Helper to display language name
  const getLanguageName = (code) => {
    const names = {
      en: 'English',
      es: 'Spanish',
      fr: 'French',
      hi: 'Hindi',
      mr: 'Marathi',
      ta: 'Tamil',
      ja: 'Japanese'
    }
    return names[code] || code
  }

  // Helper to map language code to BCP 47 language tag for voice search
  const getSpeechLang = (code) => {
    const langMap = {
      en: 'en-US',
      es: 'es-ES',
      fr: 'fr-FR',
      hi: 'hi-IN',
      mr: 'mr-IN',
      ta: 'ta-IN',
      ja: 'ja-JP'
    }
    return langMap[code] || 'en-US'
  }

  const handleSpeak = () => {
    if (!caption || !supported) return

    // Find a voice that matches the selected language
    const langTag = getSpeechLang(language)
    const voice = voices.find(v => v.lang.startsWith(language)) ||
                  voices.find(v => v.lang === langTag) ||
                  voices.find(v => v.lang.startsWith(langTag.split('-')[0])) ||
                  null

    if (voice) {
      speak({ text: caption, voice })
    } else {
      // Fallback: speak with default voice (usually English)
      speak({ text: caption })
      console.warn(`No voice found for language ${language}, using default.`)
    }
  }

  return (
    <>
      {!goBack && (
        <div style={styles.container}>
          {/* Background Elements */}
          <div style={styles.backgroundCircles}>
            <div style={styles.circle1}></div>
            <div style={styles.circle2}></div>
            <div style={styles.circle3}></div>
          </div>
          
          {/* Floating Particles */}
          <div style={styles.floatingParticles}>
            {[...Array(10)].map((_, i) => (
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
            
            <button
              onClick={() => setGoBack(true)}
              style={styles.backButton}
              onMouseEnter={() => setActiveButton('back')}
              onMouseLeave={() => setActiveButton(null)}
            >
              <span style={styles.backArrow}>←</span>
              Back to Upload
            </button>
          </header>

          <main style={styles.main}>
            <div style={styles.resultCard}>
              <h2 style={styles.title}>✨ Generated Caption</h2>
              <p style={styles.subtitle}>Your AI-powered caption is ready!</p>
              
              <div style={styles.contentGrid}>
                {/* Left Column - Image & Controls */}
                <div style={styles.leftColumn}>
                  {/* Image Preview */}
                  <div style={styles.imageSection}>
                    <h3 style={styles.sectionTitle}>Image Preview</h3>
                    {preview && (
                      <div style={styles.imageContainer}>
                        <img 
                          src={preview} 
                          style={styles.previewImage} 
                          alt="Your uploaded image" 
                        />
                        <div style={styles.imageOverlay}>
                          <span style={styles.overlayIcon}>📷</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Tone Selector */}
                  <div style={styles.controlsSection}>
                    <h3 style={styles.sectionTitle}>🎚 Select Tone</h3>
                    <div style={styles.toneSelectorContainer}>
                      <div style={styles.toneSelector}>
                        <select
                          value={tone}
                          onChange={(e) => setTone(e.target.value)}
                          style={styles.toneSelect}
                        >
                          <option value="neutral">🎭 Neutral</option>
                          <option value="funny">😂 Funny</option>
                          <option value="romantic">💕 Romantic</option>
                          <option value="dramatic">🎬 Dramatic</option>
                          <option value="professional">💼 Professional</option>
                          <option value="instagram">📱 Instagram Style</option>
                        </select>
                        <div style={styles.selectArrow}>▼</div>
                      </div>
                      <p style={styles.toneHint}>
                        Choose a tone that matches your image's mood
                      </p>
                    </div>
                  </div>

                  {/* Language Selector */}
                  <div style={styles.controlsSection}>
                    <h3 style={styles.sectionTitle}>🌐 Select Language</h3>
                    <div style={styles.toneSelectorContainer}>
                      <div style={styles.toneSelector}>
                        <select
                          value={language}
                          onChange={(e) => setLanguage(e.target.value)}
                          style={styles.toneSelect}
                        >
                          <option value="en">🇺🇸 English</option>
                          <option value="es">🇪🇸 Spanish</option>
                          <option value="fr">🇫🇷 French</option>
                          <option value="hi">🇮🇳 Hindi</option>
                          <option value="mr">🇮🇳 Marathi</option>
                          <option value="ta">🇮🇳 Tamil</option>
                          <option value="ja">🇯🇵 Japanese</option>
                        </select>
                        <div style={styles.selectArrow}>▼</div>
                      </div>
                      <p style={styles.toneHint}>
                        Captions will be translated automatically.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column - Caption & Actions */}
                <div style={styles.rightColumn}>
                  {/* Caption Display */}
                  <div style={styles.captionSection}>
                    <div style={styles.captionHeader}>
                      <h3 style={styles.sectionTitle}>📝 Your Caption</h3>
                      {!loading && caption && (
                        <button 
                          onClick={copyToClipboard}
                          style={{
                            ...styles.copyButton,
                            ...(isCopied ? styles.copyButtonSuccess : {}),
                          }}
                          onMouseEnter={() => setActiveButton('copy')}
                          onMouseLeave={() => setActiveButton(null)}
                        >
                          {isCopied ? '✓ Copied!' : '📋 Copy'}
                        </button>
                      )}
                    </div>
                    
                    {loading ? (
                      <div style={styles.loaderContainer}>
                        <div style={styles.loaderText}>Generating your perfect caption...</div>
                        <Loader />
                      </div>
                    ) : (
                      <div style={styles.captionBox}>
                        <p style={styles.captionText}>{caption}</p>
                        <div style={styles.captionFooter}>
                          <span style={styles.toneBadge}>
                            {tone === 'neutral' && '🎭'}
                            {tone === 'funny' && '😂'}
                            {tone === 'romantic' && '💕'}
                            {tone === 'dramatic' && '🎬'}
                            {tone === 'professional' && '💼'}
                            {tone === 'instagram' && '📱'}
                            {tone.charAt(0).toUpperCase() + tone.slice(1)} Tone
                          </span>
                          <span style={styles.languageBadge}>
                            🌐 {getLanguageName(language)}
                          </span>
                          <span style={styles.lengthBadge}>
                            📏 {caption.length} chars
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div style={styles.actionsSection}>
                    <div style={styles.buttonsGrid}>
                      <button 
                        onClick={handleSpeak}
                        style={{
                          ...styles.actionButton,
                          ...(activeButton === 'speak' ? styles.actionButtonHover : {}),
                        }}
                        disabled={loading || !caption || !supported}
                        onMouseEnter={() => setActiveButton('speak')}
                        onMouseLeave={() => setActiveButton(null)}
                      >
                        <span style={styles.buttonIcon}>🔊</span>
                        Speak Caption
                        <span style={styles.buttonArrow}>▶</span>
                      </button>
                      
                      <button 
                        onClick={fetchCaption}
                        style={{
                          ...styles.actionButton,
                          ...(activeButton === 'refresh' ? styles.actionButtonHover : {}),
                        }}
                        onMouseEnter={() => setActiveButton('refresh')}
                        onMouseLeave={() => setActiveButton(null)}
                      >
                        <span style={styles.buttonIcon}>🔄</span>
                        Refresh Caption
                        <span style={styles.buttonArrow}>↻</span>
                      </button>
                    </div>
                    
                    <div style={styles.shareSection}>
                      <h4 style={styles.shareTitle}>Share on:</h4>
                      <div style={styles.socialIcons}>
                        {['📱', '📷', '📘', '🐦', '💼'].map((icon, index) => (
                          <span 
                            key={index} 
                            style={styles.socialIcon}
                            onMouseEnter={() => setActiveButton(`social-${index}`)}
                            onMouseLeave={() => setActiveButton(null)}
                          >
                            {icon}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tips */}
              <div style={styles.tipsSection}>
                <h4 style={styles.tipsTitle}>💡 Pro Tips:</h4>
                <ul style={styles.tipsList}>
                  <li style={styles.tipItem}>Try different tones for varied perspectives</li>
                  <li style={styles.tipItem}>Use the refresh button for more caption options</li>
                  <li style={styles.tipItem}>Listen to the caption in your selected language</li>
                  <li style={styles.tipItem}>Switch languages for international audiences (Hindi, Marathi, Tamil, Japanese now supported!)</li>
                </ul>
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer style={styles.footer}>
            <div style={styles.footerDivider}></div>
            <p style={styles.footerText}>
              Create amazing content with AI-powered captions in multiple languages
            </p>
            <div style={styles.footerIcons}>
              {['✨', '🎨', '🤖', '💫'].map((icon, index) => (
                <span key={index} style={styles.footerIcon}>
                  {icon}
                </span>
              ))}
            </div>
          </footer>
        </div>
      )}

      {goBack && <Upload />}
    </>
  )
}

// ... (keep all styles unchanged from the previous version) ...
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

const particleFloat = {
  animationName: 'particleFloat',
  animationIterationCount: 'infinite',
  animationTimingFunction: 'linear'
};

const styles = {
  // Main Container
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

  backButton: {
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: 'white',
    padding: '0.75rem 1.5rem',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'all 0.3s ease',
  },

  backArrow: {
    fontSize: '1.2rem',
  },

  // Main Content
  main: {
    position: 'relative',
    zIndex: 5,
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 2rem',
  },

  resultCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    borderRadius: '25px',
    padding: '2.5rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
    marginBottom: '2rem',
  },

  title: {
    fontSize: '2.5rem',
    fontWeight: 800,
    margin: '0 0 0.5rem 0',
    background: 'linear-gradient(45deg, #fff 0%, #a5b4fc 100%)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  },

  subtitle: {
    fontSize: '1.1rem',
    color: '#cbd5e1',
    margin: '0 0 2rem 0',
    opacity: 0.9,
  },

  // Content Grid
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.2fr',
    gap: '2.5rem',
    marginBottom: '2rem',
  },

  leftColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },

  rightColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },

  // Image Section
  imageSection: {
    background: 'rgba(255, 255, 255, 0.03)',
    borderRadius: '15px',
    padding: '1.5rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },

  sectionTitle: {
    fontSize: '1.3rem',
    fontWeight: 600,
    color: 'white',
    margin: '0 0 1rem 0',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },

  imageContainer: {
    position: 'relative',
    borderRadius: '12px',
    overflow: 'hidden',
    border: '2px solid rgba(102, 126, 234, 0.5)',
  },

  previewImage: {
    width: '100%',
    height: '280px',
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

  // Controls Section
  controlsSection: {
    background: 'rgba(255, 255, 255, 0.03)',
    borderRadius: '15px',
    padding: '1.5rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },

  toneSelectorContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },

  toneSelector: {
    position: 'relative',
  },

  toneSelect: {
    width: '100%',
    padding: '1rem 1.5rem',
    fontSize: '1rem',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '12px',
    color: 'white',
    appearance: 'none',
    cursor: 'pointer',
    fontWeight: 500,
  },

  selectArrow: {
    position: 'absolute',
    right: '1.5rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#a5b4fc',
    pointerEvents: 'none',
  },

  toneHint: {
    fontSize: '0.85rem',
    color: '#94a3b8',
    margin: '0.5rem 0 0 0',
  },

  // Caption Section
  captionSection: {
    background: 'rgba(255, 255, 255, 0.03)',
    borderRadius: '15px',
    padding: '1.5rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    flex: 1,
  },

  captionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },

  copyButton: {
    background: 'rgba(102, 126, 234, 0.2)',
    border: '1px solid rgba(102, 126, 234, 0.3)',
    color: '#a5b4fc',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'all 0.3s ease',
  },

  copyButtonSuccess: {
    background: 'rgba(46, 204, 113, 0.2)',
    borderColor: 'rgba(46, 204, 113, 0.3)',
    color: '#2ecc71',
  },

  loaderContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '200px',
  },

  loaderText: {
    color: '#cbd5e1',
    marginBottom: '1.5rem',
    fontSize: '1rem',
  },

  captionBox: {
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '12px',
    padding: '1.5rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    minHeight: '200px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },

  captionText: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    color: 'white',
    margin: 0,
  },

  captionFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginTop: '1rem',
    paddingTop: '1rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
  },

  toneBadge: {
    background: 'rgba(102, 126, 234, 0.2)',
    color: '#a5b4fc',
    padding: '0.4rem 0.8rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
  },

  languageBadge: {
    background: 'rgba(102, 126, 234, 0.2)',
    color: '#a5b4fc',
    padding: '0.4rem 0.8rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
  },

  lengthBadge: {
    background: 'rgba(255, 255, 255, 0.1)',
    color: '#cbd5e1',
    padding: '0.4rem 0.8rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
  },

  // Actions Section
  actionsSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },

  buttonsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },

  actionButton: {
    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.8) 100%)',
    border: 'none',
    color: 'white',
    padding: '1rem 1.5rem',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    transition: 'all 0.3s ease',
  },

  actionButtonHover: {
    transform: 'translateY(-3px)',
    boxShadow: '0 10px 20px rgba(102, 126, 234, 0.4)',
  },

  buttonIcon: {
    fontSize: '1.3rem',
  },

  buttonArrow: {
    fontSize: '1.2rem',
    opacity: 0.9,
  },

  shareSection: {
    background: 'rgba(255, 255, 255, 0.03)',
    borderRadius: '12px',
    padding: '1.5rem',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },

  shareTitle: {
    fontSize: '1rem',
    color: '#cbd5e1',
    margin: '0 0 1rem 0',
  },

  socialIcons: {
    display: 'flex',
    justifyContent: 'space-around',
  },

  socialIcon: {
    fontSize: '1.8rem',
    opacity: 0.7,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },

  // Tips Section
  tipsSection: {
    background: 'rgba(102, 126, 234, 0.1)',
    borderRadius: '15px',
    padding: '1.5rem',
    border: '1px solid rgba(102, 126, 234, 0.2)',
  },

  tipsTitle: {
    fontSize: '1.2rem',
    color: 'white',
    margin: '0 0 1rem 0',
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
    padding: '0.5rem 0',
    color: '#cbd5e1',
    fontSize: '0.95rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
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
    
    @keyframes particleFloat {
      0% { transform: translateY(100vh) rotate(0deg); }
      100% { transform: translateY(-100vh) rotate(360deg); }
    }
    
    .back-button:hover {
      background: rgba(255, 255, 255, 0.2);
      transform: translateX(-5px);
    }
    
    .image-container:hover .image-overlay {
      opacity: 1;
    }
    
    .action-button:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
    }
    
    .copy-button:hover {
      background: rgba(102, 126, 234, 0.3);
    }
    
    .social-icon:hover {
      opacity: 1;
      transform: translateY(-3px);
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
    
    select option {
      background: #1e1b4b;
      color: white;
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

export default Result;