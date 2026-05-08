import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav className={`${styles.navbar} glass glow`}>
      <div className={styles.logoContainer}>
        <div className={styles.logo}>LT</div>
        <h1 className={styles.title}>LegendsTalks AI</h1>
      </div>
      <p className={styles.subtitle}>Chat With History's Greatest Minds</p>
    </nav>
  );
}

export default Navbar;