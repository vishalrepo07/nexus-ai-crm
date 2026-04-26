import styles from './page.module.css';

export default function Intelligence() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Intelligence Feed</h1>
        <p className={styles.subtitle}>Cinematic narrative and Zen focus of your sales strategy.</p>
      </header>
      <div className={styles.content}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className="material-icons-outlined">auto_awesome</span>
            <h2>Zen Focus Mode</h2>
          </div>
          <p className={styles.narrative}>
            Your pipeline requires immediate attention in the Enterprise segment. 
            Two key deals are stalling, representing $4.5M in potential revenue. 
            The system suggests initiating contact with the technical leads to bypass current blockers.
          </p>
          <button className={styles.btnPrimary}>Generate Outreach Strategy</button>
        </div>
      </div>
    </div>
  );
}
