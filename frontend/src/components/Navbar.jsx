import styles from './Navbar.module.css';

function Navbar({ title, activeTab, selectedFigure }) {
  const getFigureDisplayName = () => {
    switch (selectedFigure) {
      case 'einstein': return 'Albert Einstein';
      case 'kalam': return 'APJ Abdul Kalam';
      case 'tesla': return 'Nikola Tesla';
      case 'ambedkar': return 'B. R. Ambedkar';
      default: return 'Historical Guide';
    }
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.leftSection}>
        <div className={styles.titleContainer}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>
            {activeTab === 'chat' 
              ? `Chatting with ${getFigureDisplayName()}` 
              : 'Interactive Historical AI Chatbot'}
          </p>
        </div>

        {activeTab === 'chat' && (
          <div className={styles.statusWrapper}>
            <span className={styles.pulseDot} />
            <span>Active</span>
          </div>
        )}
      </div>

      <div className={styles.rightSection}>
        <span className={styles.navbarBrand}>LegendsTalks AI</span>
      </div>
    </header>
  );
}

export default Navbar;