import styles from './page.module.css';

export default function Accounts() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Account Details</h1>
        <p className={styles.subtitle}>Comprehensive view of client relationships and health scores.</p>
      </header>
      <div className={styles.content}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className="material-icons-outlined">business</span>
            <h2>Acme Corp</h2>
          </div>
          <div className={styles.grid}>
            <div className={styles.metric}>
              <span>Annual Contract Value</span>
              <strong>$120,000</strong>
            </div>
            <div className={styles.metric}>
              <span>Health Score</span>
              <strong style={{color: 'var(--color-error)'}}>Critical</strong>
            </div>
            <div className={styles.metric}>
              <span>Last Contact</span>
              <strong>14 days ago</strong>
            </div>
          </div>
          <p className={styles.notes}>
            <strong>AI Summary:</strong> Account health is declining due to lack of engagement. Recommended action is to schedule an executive business review.
          </p>
        </div>
      </div>
    </div>
  );
}
