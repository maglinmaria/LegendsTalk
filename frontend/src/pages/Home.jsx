import { useState, useEffect } from "react";
import { 
  Home as HomeIcon, 
  MessageSquare, 
  Users, 
  Info, 
  Sun, 
  Moon, 
  ChevronLeft, 
  ChevronRight, 
  Menu, 
  X, 
  Sparkles, 
  ArrowRight, 
  MessageCircle,
  Lightbulb
} from "lucide-react";
import Navbar from "../components/Navbar";
import FigureSelector from "../components/FigureSelector";
import ChatBox from "../components/ChatBox";
import styles from './Home.module.css';
import { motion, AnimatePresence } from "framer-motion";

function Home({ theme, toggleTheme }) {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedFigure, setSelectedFigure] = useState("einstein");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Close mobile sidebar on tab change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [activeTab]);

  const handleFigureSelect = (figureId) => {
    setSelectedFigure(figureId);
    setActiveTab("chat"); // Auto-redirect to chat when figure is selected
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case "home": return "Home";
      case "chat": return "AI Chatroom";
      case "figures": return "Historical Legends";
      case "about": return "About LegendsTalks";
      default: return "LegendsTalks";
    }
  };

  return (
    <div className={styles.homeContainer}>
      {/* Mobile Sidebar Hamburger Toggle */}
      <button 
        className={styles.mobileToggle}
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        aria-label="Toggle Navigation Menu"
      >
        {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar Overlay for Mobile */}
      <div 
        className={`${styles.sidebarOverlay} ${isMobileOpen ? styles.visible : ''}`}
        onClick={() => setIsMobileOpen(false)}
      />

      {/* Collapsible Sidebar */}
      <aside className={`${styles.sidebar} ${isSidebarCollapsed ? styles.collapsed : ''} ${isMobileOpen ? styles.mobileOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>LT</div>
          <span className={styles.logoText}>LegendsTalks</span>
        </div>

        {/* Desktop Collapse Toggle Arrow */}
        <button 
          className={styles.collapseBtn}
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          aria-label={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isSidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        {/* Sidebar Menu Links */}
        <nav className={styles.menuList}>
          <div 
            className={`${styles.menuItem} ${activeTab === "home" ? styles.menuItemActive : ""}`}
            onClick={() => setActiveTab("home")}
          >
            <HomeIcon size={20} />
            <span className={styles.menuText}>Home</span>
          </div>

          <div 
            className={`${styles.menuItem} ${activeTab === "chat" ? styles.menuItemActive : ""}`}
            onClick={() => setActiveTab("chat")}
          >
            <MessageSquare size={20} />
            <span className={styles.menuText}>Chat</span>
          </div>

          <div 
            className={`${styles.menuItem} ${activeTab === "figures" ? styles.menuItemActive : ""}`}
            onClick={() => setActiveTab("figures")}
          >
            <Users size={20} />
            <span className={styles.menuText}>Historical Figures</span>
          </div>

          <div 
            className={`${styles.menuItem} ${activeTab === "about" ? styles.menuItemActive : ""}`}
            onClick={() => setActiveTab("about")}
          >
            <Info size={20} />
            <span className={styles.menuText}>About</span>
          </div>
        </nav>

        {/* Theme System Toggle Button */}
        <div className={styles.sidebarFooter}>
          <button className={styles.themeBtn} onClick={toggleTheme}>
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`${styles.contentArea} ${isSidebarCollapsed ? styles.collapsed : ''}`}>
        <Navbar title={getPageTitle()} activeTab={activeTab} selectedFigure={selectedFigure} />
        
        <div className="page-content">
          <AnimatePresence mode="wait">
            {activeTab === "home" && (
              <motion.section 
                key="home"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className={styles.heroSection}
              >
                <div className={styles.heroContent}>
                  <div className={styles.heroBadge}>
                    <Sparkles size={14} style={{ marginRight: '6px', display: 'inline', verticalAlign: 'middle' }} />
                    Experience History in Real Time
                  </div>
                  <h1 className="hero-title">
                    Talk with History's Greatest Minds
                  </h1>
                  <p className="hero-subtitle">
                    Immerse yourself in conversational learning. Chat directly with simulated consciousnesses of Albert Einstein, APJ Abdul Kalam, Nikola Tesla, and B. R. Ambedkar.
                  </p>
                  
                  <div className={styles.ctaGroup}>
                    <button 
                      className={styles.ctaBtnPrimary}
                      onClick={() => setActiveTab("chat")}
                    >
                      Start Chatting <ArrowRight size={18} />
                    </button>
                    <button 
                      className={styles.ctaBtnSecondary}
                      onClick={() => setActiveTab("figures")}
                    >
                      Browse Legends
                    </button>
                  </div>
                </div>

                {/* Home features grid */}
                <div className={styles.featuresGrid}>
                  <div className={styles.featureCard}>
                    <div className={styles.featureIcon}>
                      <MessageCircle size={22} />
                    </div>
                    <h3 className={styles.featureTitle}>Deep Conversations</h3>
                    <p className={styles.featureDesc}>
                      Ask complex questions, seek mentorship, or debate theories. Our AI personas maintain detailed character profiles and facts.
                    </p>
                  </div>

                  <div className={styles.featureCard}>
                    <div className={styles.featureIcon}>
                      <Lightbulb size={22} />
                    </div>
                    <h3 className={styles.featureTitle}>Contextual Bios</h3>
                    <p className={styles.featureDesc}>
                      Explore prompt suggestions, character accomplishments, and background biographies directly inside the workspace.
                    </p>
                  </div>

                  <div className={styles.featureCard}>
                    <div className={styles.featureIcon}>
                      <Sparkles size={22} />
                    </div>
                    <h3 className={styles.featureTitle}>Polished Aesthetics</h3>
                    <p className={styles.featureDesc}>
                      Enjoy responsive glassmorphic cards, smooth page transitions, glow states, and seamless dark and light mode themes.
                    </p>
                  </div>
                </div>
              </motion.section>
            )}

            {activeTab === "figures" && (
              <motion.section 
                key="figures"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <FigureSelector 
                  selectedFigure={selectedFigure} 
                  setSelectedFigure={handleFigureSelect} 
                />
              </motion.section>
            )}

            {activeTab === "chat" && (
              <motion.section 
                key="chat"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                  {/* Small visual guide to change figure if needed */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '0 auto', width: '100%', maxWidth: '900px', padding: '0 1rem' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Currently speaking to <strong style={{ color: 'var(--accent)' }}>
                        {selectedFigure === 'einstein' ? 'Albert Einstein' : 
                         selectedFigure === 'kalam' ? 'APJ Abdul Kalam' :
                         selectedFigure === 'tesla' ? 'Nikola Tesla' : 
                         'Dr. B. R. Ambedkar'}
                      </strong>
                    </span>
                    <button 
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--accent-secondary)',
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                      onClick={() => setActiveTab("figures")}
                    >
                      Change Character <ArrowRight size={14} />
                    </button>
                  </div>

                  <ChatBox selectedFigure={selectedFigure} />
                </div>
              </motion.section>
            )}

            {activeTab === "about" && (
              <motion.section 
                key="about"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className={`${styles.aboutContainer} glass-card`}
              >
                <h2 className={styles.aboutTitle}>About LegendsTalks</h2>
                <p className={styles.aboutText}>
                  LegendsTalks is an interactive AI-powered platform that lets users converse with history's greatest figures. By combining advanced Large Language Models (LLMs) with historical records, autobiographies, and curated data, it replicates the voices and minds of iconic scientists and reform leaders.
                </p>
                <p className={styles.aboutText}>
                  Our chatbot backend incorporates a custom Llama 3 API via Groq Cloud, loaded with detailed persona profiles, wikipedia pages, and quotes files. The frontend is fully optimized for college demonstrations, startup pitches, and developer portfolios.
                </p>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', marginTop: '1.5rem' }}>Tech Stack & Libraries:</h3>
                <div className={styles.aboutTechList}>
                  <span className={styles.techTag}>React 18</span>
                  <span className={styles.techTag}>Vite</span>
                  <span className={styles.techTag}>Framer Motion</span>
                  <span className={styles.techTag}>Lucide Icons</span>
                  <span className={styles.techTag}>Flask (Python)</span>
                  <span className={styles.techTag}>Groq SDK (Llama 3)</span>
                  <span className={styles.techTag}>CSS Modules</span>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default Home;