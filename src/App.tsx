import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Star, ArrowUpRight, Menu, X, Lock, BarChart3, Wallet, Landmark, Smartphone, LayoutGrid, Check } from 'lucide-react'
import { useState, useEffect } from 'react'
import Lenis from 'lenis'
import './App.css'
import 'lenis/dist/lenis.css'

function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    // Create local Lenis instance to sync with global if possible, 
    // or just listen to window since Lennox handles the RAF globally.
    // Actually, in this setup, I'll just use a direct scroll listener for this isolated component
    // but optimized to use requestAnimationFrame.
    
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 150
          setScrolled(isScrolled)
          if (!isScrolled) setMenuOpen(false)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Floating Mini Menu (Scroll Triggered) */}
      <motion.div 
        className="floating-mini-menu"
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
          y: scrolled ? 0 : -100, 
          opacity: scrolled ? 1 : 0,
          pointerEvents: scrolled ? 'auto' : 'none'
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <div className="mini-logo" onClick={(e) => {
          e.stopPropagation()
          window.location.reload()
        }}>
          <img 
            src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1775220008/Untitled_design_27_uuz318.png" 
            alt="Logo" 
          />
        </div>
        <div className="mini-divider"></div>
        <div className="mini-text">Menu</div>
        <div className="mini-trigger">
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </div>
      </motion.div>

      {/* Floating Dropdown List Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            className="full-overlay-menu"
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
          >
            <nav className="overlay-nav">
              <a href="#" onClick={() => setMenuOpen(false)}>Home</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
              <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
              <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
              <a href="#blog" onClick={() => setMenuOpen(false)}>Blog</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className={`navbar-wrapper ${scrolled ? 'nav-hidden' : ''}`}>
        <div className="logo-img">
          <img 
            src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1775220008/Untitled_design_27_uuz318.png" 
            alt="Logo" 
            style={{ width: '100%', height: '100%' }}
          />
        </div>
        <div className="nav-links">
          <a href="#" className="active">Home</a>
          <a href="#about">About us</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#blog">Blog</a>
        </div>
        <button className="btn-start">Get Started</button>
        
        <button className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
    </>
  )
}

function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 500)
          return 100
        }
        return prev + 1
      })
    }, 30)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <motion.div 
      className="loader-overlay"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
    >
      <div className="loader-content">
        <motion.div 
          className="loader-logo-img"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <img 
            src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1775220008/Untitled_design_27_uuz318.png" 
            alt="Logo" 
          />
        </motion.div>
        
        <h1 className="loader-brand-text">Catalis</h1>
        
        <div className="loader-progress-container">
          <motion.div 
            className="loader-progress-bar"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="loader-percentage">{progress}%</div>
      </div>
    </motion.div>
  )
}

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Lenis Global instance for scrollTo access
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    // Intercept all anchor clicks for slow-glide autoscroll
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const anchor = target.closest('a')
      if (anchor && anchor.getAttribute('href')?.startsWith('#')) {
        const id = anchor.getAttribute('href')
        if (id && id !== '#') {
          e.preventDefault()
          const element = document.querySelector(id) as HTMLElement
          if (element) {
            lenis.scrollTo(element, {
              duration: 2.5, // Even slower and more luxurious
              offset: -80,   // Account for header offset
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            })
          }
        }
      }
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      lenis.destroy()
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [])

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <Loader key="loader" onComplete={() => setLoading(false)} />
      ) : (
        <motion.div 
          key="main"
          className="app-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Navigation />

          <div className="hero-wrapper">
            <section className="hero-section">
              <motion.h1 
                className="hero-title"
                initial={{ opacity: 0, y: 30, filter: 'blur(30px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              >
                Build and <span>Growth</span> with Scalable Tools
              </motion.h1>
              <p className="hero-subtitle">
                Easily adapt to changes and scale your operations with our flexible infrastructure, designed to support your business growth.
              </p>
          <div className="hero-actions">
            <button className="btn-primary">Get Started</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </section>

        <div className="floating-elements">
          {/* Transactions Card */}
          <motion.div 
            className="card card-transactions"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
          >
            <div className="card-header">
              <div className="card-title">Transactions</div>
            </div>
            <div className="stat-value">
              85% <span className="stat-change"><ArrowUpRight size={16} /> +12%</span>
            </div>
            <div className="striped-bar-container">
               {[0.6, 0.4, 0.8, 0.5, 0.7, 0.9, 0.6, 0.8].map((h, i) => (
                <motion.div 
                  key={i} 
                  className="striped-bar"
                  initial={{ height: 0 }}
                  animate={{ height: `${h * 100}%` }}
                  transition={{ delay: 1 + (i * 0.1), duration: 0.8 }}
                />
              ))}
            </div>
          </motion.div>

          {/* User Card */}
          <motion.div 
            className="card card-user"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 100, damping: 15 }}
          >
            <div className="card-graph-container">
              <div className="gauge-center-text" style={{ top: '55%' }}>
                <span className="gauge-main-val">80%</span>
              </div>
              
              <div className="area-chart-wrapper">
                <svg viewBox="0 0 400 150" preserveAspectRatio="none" style={{ width: '100%', height: '140px' }}>
                  <defs>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M0,150 L0,80 Q100,20 200,90 T400,60 L400,150 Z"
                    fill="url(#areaGradient)"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                  <motion.path
                    d="M0,80 Q100,20 200,90 T400,60"
                    fill="none"
                    stroke="#1d4ed8"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />
                </svg>
              </div>
            </div>

            <div className="card-footer-graphs">
              <div className="segmented-progress">
                <div className="progress-segment active" style={{ width: '45%' }}></div>
                <div className="progress-segment" style={{ width: '25%' }}></div>
                <div className="progress-segment inactive" style={{ width: '30%' }}></div>
              </div>
            </div>
          </motion.div>

          {/* Monthly Card */}
          <motion.div 
            className="card card-monthly"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4, type: "spring", stiffness: 100, damping: 15 }}
          >
            <div className="card-header">
              <div className="card-title">Monthly</div>
            </div>
            
            <div className="radial-progress-container">
              <svg viewBox="0 0 100 100" className="radial-svg" style={{ width: '140px', height: '140px' }}>
                <circle cx="50" cy="50" r="40" className="radial-bg" strokeWidth="8" />
                <motion.circle 
                  cx="50" cy="50" r="40" 
                  className="radial-fill" 
                  strokeWidth="8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 0.72 }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.8 }}
                />
              </svg>
              <div className="radial-center-text">
                <span className="radial-val">72%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <section id="about" className="about-section">
        <div className="about-badge">
          <Star className="star-icon" fill="currentColor" /> ABOUT US
        </div>
        <motion.h2 
          className="about-headline"
          initial={{ opacity: 0, y: 30, filter: 'blur(30px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          We are passionate about empowering individuals and businesses to take control of their finances and achieve their financial goals.
        </motion.h2>
        
        <div className="about-image-container">
          <img 
            src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1775225449/Enhance_image_quality_202604031610_i93hu3.jpg" 
            alt="About" 
            className="about-img"
          />
        </div>

        <div className="about-stats">
          <div className="stat-group">
            <div className="stat-number">80%</div>
            <div className="stat-label">Reduction in reporting time.</div>
          </div>
          <div className="stat-group">
            <div className="stat-number">$70k</div>
            <div className="stat-label">Savings per month (approx)</div>
          </div>
          <div className="stat-group">
            <div className="stat-number">99</div>
            <div className="stat-label">Increase in billing hours</div>
          </div>
        </div>
      </section>

      <section className="benefits-section">
        <div className="benefits-badge">
          <Star className="star-icon" fill="currentColor" /> BENEFITS
        </div>
        
        <motion.h2 
          className="benefits-title"
          initial={{ opacity: 0, y: 30, filter: 'blur(30px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          your finance
        </motion.h2>
        
        <p className="benefits-subtitle">
          Easily adapt to changes and scale your operations with our flexible infrastructure, designed to support your business growth.
        </p>

        <div className="benefits-grid">
          {/* Card 1 */}
          <motion.div 
            className="benefit-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="benefit-icon-wrapper">
              <Lock size={22} />
            </div>
            <h3>Budgeting and expense tracking</h3>
            <p>Take control of your finances with our intuitive budgeting and expense-tracking solution. Easily manage your income</p>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            className="benefit-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="benefit-icon-wrapper">
              <BarChart3 size={22} />
            </div>
            <h3>Investment management</h3>
            <p>Take control of your finances with our intuitive budgeting and expense-tracking solution. Easily manage your income</p>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            className="benefit-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="benefit-icon-wrapper">
              <Wallet size={22} />
            </div>
            <h3>The digital transformation journey</h3>
            <p>involves integrating digital technologies into all areas of a business, fundamentally changing how it operates</p>
          </motion.div>

          {/* Card 4 */}
          <motion.div 
            className="benefit-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="benefit-icon-wrapper">
              <Landmark size={22} />
            </div>
            <h3>Market expansion strategy</h3>
            <p>A market expansion strategy involves identifying and entering new markets to increase a company's customer base and revenue</p>
          </motion.div>
        </div>

        <div className="benefits-footer">
          <button className="btn-get-started-benefits">Get Started</button>
        </div>
      </section>

      <section id="features" className="features-section">
        <div className="about-badge">
          <Star className="star-icon" fill="currentColor" /> FEATURES
        </div>
        
        <motion.h2 
          className="features-headline"
          initial={{ opacity: 0, y: 30, filter: 'blur(30px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Everything you need to <em>manage</em> and scale your business
        </motion.h2>
        
        <p className="features-subtitle">
          Our platform provides advanced tools and insights to help you manage, grow, and secure your financial assets.
        </p>

        <button className="btn-secondary" style={{ backgroundColor: '#111827', color: 'white' }}>Learn More</button>

        <div className="features-grid">
          {/* Feature 1 */}
          <div className="feature-card">
            <h3>Intuitive user interface</h3>
            <div className="feature-mockup">
              <div className="card" style={{ width: '100%', height: 'auto', scale: '0.8', boxShadow: 'none' }}>
                <div className="card-header"><div className="card-title" style={{ fontSize: '1rem' }}>Expenses</div></div>
                <div className="stat-value" style={{ fontSize: '2.5rem' }}>85%</div>
                <div className="striped-bar-container" style={{ height: '80px' }}>
                  {[0.4, 0.7, 0.5, 0.8].map((h, i) => <div key={i} className="striped-bar" style={{ height: `${h * 100}%` }} />)}
                </div>
              </div>
            </div>
            <p className="feature-desc">User-friendly design for effortless navigation and usability</p>
          </div>

          {/* Feature 2 */}
          <div className="feature-card">
            <h3>Automated processes</h3>
            <div className="feature-mockup">
              <div className="card" style={{ width: '100%', height: 'auto', scale: '0.8', boxShadow: 'none' }}>
                 <div className="card-graph-container" style={{ height: '120px' }}>
                    <div className="gauge-center-text" style={{ fontSize: '2rem', top: '55%' }}>80%</div>
                    <svg viewBox="0 0 100 50" style={{ transform: 'rotate(-180deg)' }}>
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="10" strokeDasharray="126 126" />
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#1d4ed8" strokeWidth="10" strokeDasharray="100 126" />
                    </svg>
                 </div>
              </div>
            </div>
            <p className="feature-desc">Streamlined workflows to increase efficiency and reduce manual tasks</p>
          </div>

          {/* Feature 3 */}
          <div className="feature-card">
            <h3>Secure transactions</h3>
            <div className="feature-mockup">
              <div className="card" style={{ width: '100%', height: 'auto', scale: '0.8', boxShadow: 'none' }}>
                <div style={{ textAlign: 'center', padding: '1rem' }}>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.5rem' }}>Your balance</div>
                  <div style={{ fontSize: '2rem', fontWeight: '700' }}>$1,200</div>
                  <div style={{ marginTop: '1rem', height: '4px', background: '#f1f5f9', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ width: '60%', height: '100%', background: '#3b82f6' }}></div>
                  </div>
                </div>
              </div>
            </div>
            <p className="feature-desc">Safeguard your purchases with encrypted transactions and fraud detection</p>
          </div>

          {/* Feature 4 */}
          <div className="feature-card">
            <h3>Advanced security features</h3>
            <div className="feature-mockup">
              <div className="card" style={{ width: '100%', height: 'auto', scale: '0.8', boxShadow: 'none' }}>
                 <div className="card-header" style={{ marginBottom: '0.5rem' }}>
                    <div className="card-title" style={{ fontSize: '1rem' }}>Transactions</div>
                    <div style={{ fontSize: '0.7rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px', background: '#f1f5f9', padding: '4px 8px', borderRadius: '999px' }}>
                      Monthly <ChevronDown size={10} />
                    </div>
                 </div>
                 <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                   <div style={{ fontSize: '2.4rem', fontWeight: '700' }}>85%</div>
                   <div style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: '600' }}>↑ 12%</div>
                 </div>
                 <div className="striped-bar-container" style={{ height: '60px', marginTop: '1rem', opacity: 0.3 }}>
                    {[1,2,3,4,5].map(i => <div key={i} className="striped-bar" style={{ height: '40px', borderRadius: '50%', width: '40px' }} />)}
                 </div>
              </div>
            </div>
            <p className="feature-desc">Protect your data with top-notch security protocols</p>
          </div>
        </div>
      </section>

      <section className="core-features-section">
        <div className="about-badge">
          <Star className="star-icon" fill="currentColor" /> CORE FEATURES
        </div>
        
        <motion.h2 
          className="features-headline"
          initial={{ opacity: 0, y: 30, filter: 'blur(30px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Core features that set us apart <em>from the</em> competition
        </motion.h2>
        
        <p className="features-subtitle" style={{ maxWidth: '650px' }}>
          Explore our standout features designed to deliver exceptional performance and value, distinguishing us from the competition.
        </p>

        <div className="core-features-grid">
          {/* Core Feature 1 */}
          <div className="core-card">
            <div className="core-icon-circle">
              <BarChart3 size={20} />
            </div>
            <h3>Real-time analytics</h3>
            <p>Gain actionable insights with our real-time analytics feature</p>
            <button className="btn-learn-more-core">Learn More</button>
          </div>

          {/* Core Feature 2 */}
          <div className="core-card">
            <div className="core-icon-circle">
              <Smartphone size={20} />
            </div>
            <h3>Mobile accessibility</h3>
            <p>Manage your finances on the go with our mobile-friendly platform</p>
            <button className="btn-learn-more-core">Learn More</button>
          </div>

          {/* Core Feature 3 */}
          <div className="core-card">
            <div className="core-icon-circle">
              <LayoutGrid size={20} />
            </div>
            <h3>Customizable reports</h3>
            <p>Streamline your financial processes with automated workflows</p>
            <button className="btn-learn-more-core">Learn More</button>
          </div>
        </div>
      </section>

      <section id="pricing" className="pricing-section">
        <div className="benefits-badge">
          <Star className="star-icon" fill="currentColor" /> PRICING
        </div>
        
        <motion.h2 
          className="benefits-title" 
          style={{ color: 'white' }}
          initial={{ opacity: 0, y: 30, filter: 'blur(30px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Simple, transparent <em>pricing</em>
        </motion.h2>
        
        <p className="features-subtitle" style={{ color: 'rgba(255, 255, 255, 0.9)', maxWidth: '500px' }}>
          Choose a plan that fits your business needs and budget.
        </p>

        <div className="pricing-grid">
          {/* Starter Plan */}
          <motion.div 
            className="pricing-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="pricing-card-header">
              <div className="core-icon-circle" style={{ marginBottom: 0, scale: '0.8' }}>
                <Star size={16} fill="#3b82f6" />
              </div>
              <h3>Starter Plan</h3>
            </div>
            <div className="price-title">$50.00<span> /month</span></div>
            <div style={{ fontSize: '0.9rem', color: '#1a1a1a', fontWeight: '600' }}>Features:</div>
            <div className="features-list">
              {['Basic financial analytics tools', 'Up to 3 user accounts', 'Real-time exchange rate monitoring', 'Monthly financial reports', 'Email support'].map(f => (
                <div key={f} className="feature-item">
                  <Check size={14} className="check-icon" /> {f}
                </div>
              ))}
            </div>
            <button className="btn-get-started-benefits" style={{ marginTop: 'auto', width: '100%', padding: '1rem' }}>Get Started</button>
          </motion.div>

          {/* Growth Plan */}
          <motion.div 
            className="pricing-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="pricing-card-header">
              <div className="core-icon-circle" style={{ marginBottom: 0, scale: '0.8' }}>
                <Star size={16} fill="#3b82f6" />
              </div>
              <h3>Growth Plan</h3>
            </div>
            <div className="price-title">$90.00<span> /month</span></div>
            <div style={{ fontSize: '0.9rem', color: '#1a1a1a', fontWeight: '600' }}>Features:</div>
            <div className="features-list">
              {['Advanced financial analytics tools', 'Up to 10 user accounts', 'Real-time exchange rate monitoring', 'Custom monthly financial reports', 'Priority email support'].map(f => (
                <div key={f} className="feature-item">
                  <Check size={14} className="check-icon" /> {f}
                </div>
              ))}
            </div>
            <button className="btn-get-started-benefits" style={{ marginTop: 'auto', width: '100%', padding: '1rem' }}>Get Started</button>
          </motion.div>

          {/* Scale Plan */}
          <motion.div 
            className="pricing-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="pricing-card-header">
              <div className="core-icon-circle" style={{ marginBottom: 0, scale: '0.8' }}>
                <Star size={16} fill="#3b82f6" />
              </div>
              <h3>Scale Plan</h3>
            </div>
            <div className="price-title">$150.00<span> /month</span></div>
            <div style={{ fontSize: '0.9rem', color: '#1a1a1a', fontWeight: '600' }}>Features:</div>
            <div className="features-list">
              {['Advanced analytics with forecasting tools', 'Unlimited user accounts', 'Real-time exchange rate monitoring with alerts', 'Custom and exportable financial reports', 'Dedicated support via email and chat'].map(f => (
                <div key={f} className="feature-item">
                  <Check size={14} className="check-icon" /> {f}
                </div>
              ))}
            </div>
            <button className="btn-get-started-benefits" style={{ marginTop: 'auto', width: '100%', padding: '1rem' }}>Get Started</button>
          </motion.div>
        </div>
      </section>


      <section id="blog" className="blog-section">
        <div className="about-badge">
          <Star className="star-icon" fill="currentColor" /> BLOG AND ARTICLES
        </div>
        <motion.h2 
          className="features-headline"
          initial={{ opacity: 0, y: 30, filter: 'blur(30px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Discover
        </motion.h2>
        <p className="features-subtitle">
          Explore our standout features designed to deliver exceptional performance and value, distinguishing us from the competition.
        </p>

        <div className="blog-grid">
          {/* Article 1 */}
          <div className="blog-card">
            <div className="blog-image">
              <img src="https://res.cloudinary.com/dvc9eiqau/image/upload/f_auto,q_auto/v1775233701/Enhance_image_without_202604031828_idpqw0.jpg" alt="Budgeting" loading="lazy" />
            </div>
            <h3>The Ultimate Guide to Budgeting in 2024</h3>
            <p className="blog-desc">In today's fast-paced digital landscape, Software as a Service (SaaS) has revolutionized how...</p>
            <button className="btn-read-more">Read more</button>
          </div>

          {/* Article 2 */}
          <div className="blog-card">
            <div className="blog-image">
              <img src="https://res.cloudinary.com/dvc9eiqau/image/upload/f_auto,q_auto/v1775233770/Enhance_image_without_202604031829_rvpzie.jpg" alt="Emergency Fund" loading="lazy" />
            </div>
            <h3>How to Build an Emergency Fund Without Feeling Deprived</h3>
            <p className="blog-desc">An emergency fund is your safety net when life throws unexpected expenses your way — from car...</p>
            <button className="btn-read-more">Read more</button>
          </div>

          {/* Article 3 */}
          <div className="blog-card">
            <div className="blog-image">
              <img src="https://res.cloudinary.com/dvc9eiqau/image/upload/f_auto,q_auto/v1775233785/Enhance_image_without_202604031829_1_pk6ban.jpg" alt="Mistakes" loading="lazy" />
            </div>
            <h3>The 5 Most Common Financial Mistakes Businesses Make</h3>
            <p className="blog-desc">Many businesses fail not because they lack great products or services, but because of poor financial...</p>
            <button className="btn-read-more">Read more</button>
          </div>
        </div>
      </section>

      <section className="final-cta-section">
        <div className="benefits-badge" style={{ background: 'white', color: '#1e293b' }}>
          <Star className="star-icon" fill="#3b82f6" /> JOIN US
        </div>
        
        <motion.h2 
          className="final-cta-headline"
          initial={{ opacity: 0, y: 30, filter: 'blur(30px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Achieve operational excellence <em>with</em> Catalis
        </motion.h2>
        
        <p className="final-cta-subtitle">
          Founded by data experts, we create cutting-edge SaaS analytics platforms tailored for businesses of all sizes.
        </p>

        <button className="btn-get-started-benefits" style={{ boxShadow: 'none' }}>Get Started</button>
      </section>

      <footer className="footer-section">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1775220008/Untitled_design_27_uuz318.png" alt="Catalis" style={{ width: '36px', height: '36px' }} />
              Catalis
            </div>
            <div className="newsletter-box">
              <p>Subscribe to our newsletter</p>
              <div className="newsletter-input-wrapper">
                <input type="email" placeholder="Enter your email" />
                <button className="btn-get-started-small">Get Started</button>
              </div>
            </div>
          </div>

          <div className="footer-links-column">
            <h4>Pages</h4>
            <ul>
              <li>Home V.1</li>
              <li>Home V.2</li>
              <li>Home V.3</li>
              <li>Contact V.1</li>
              <li>Contact V.2</li>
            </ul>
          </div>

          <div className="footer-links-column">
            <h4>Pages</h4>
            <ul>
              <li>Contact V.3</li>
              <li>Features</li>
              <li>Pricing</li>
              <li>About Us</li>
              <li>Blog V.1</li>
            </ul>
          </div>

          <div className="footer-links-column">
            <h4>Pages</h4>
            <ul>
              <li>Blog V.2</li>
              <li>Blog V.3</li>
              <li>Internal Blog</li>
              <li>Licensing</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-logo">
          <h1 className="massive-brand-text">Catalis</h1>
        </div>
      </footer>
    </motion.div>
    )}
    </AnimatePresence>
  )
}

export default App
