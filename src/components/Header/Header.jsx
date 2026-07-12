import styles from "./Header.module.css";

function Header() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.logoGroup}>
            <div className={styles.orbit}>
              <div className={styles.electron}></div>
            </div>
            <span className={styles.logoText}>Delvin Nexus </span>
          </div>

          <nav className={styles.nav}>
            <a href="#" className={styles.link}>Archive</a>
            <div className={styles.dot}></div>
            <a href="#" className={styles.link}>Roadmaps</a>
            <div className={styles.dot}></div>
            <a href="#" className={styles.link}>Labs</a>
          </nav>

          <div className={styles.actions}>
            <button className={styles.primeBtn}>
              <span>Start Project</span>
              <div className={styles.btnGlow}></div>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}

export default Header;
