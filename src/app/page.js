import styles from './page.module.css';

export default function Dashboard() {
  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.subtitle}>Overview of your pipeline, key metrics, and AI-curated intelligence.</p>
      </header>

      <div className={styles.grid}>
        <div className={styles.leftCol}>
          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <span className="material-icons-outlined">auto_awesome</span>
              <h2>Smart Insights</h2>
            </div>
            
            <div className={styles.insightItem}>
              <div className={styles.insightHeader}>
                <span className={styles.dotError}></span>
                <h3>Acme Corp deal stalling</h3>
              </div>
              <p>No communication in 14 days. Suggest sending the new Q3 technical whitepaper to re-engage.</p>
              <button className={styles.btnSecondary}>Draft Email</button>
            </div>

            <div className={styles.insightItem}>
              <div className={styles.insightHeader}>
                <span className={styles.dotSuccess}></span>
                <h3>Upsell Opportunity</h3>
              </div>
              <p>Globex Inc. usage metrics indicate they are ready for the Enterprise tier.</p>
              <button className={styles.btnSecondary}>Review Usage</button>
            </div>
          </section>
        </div>

        <div className={styles.rightCol}>
          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <span className="material-icons-outlined">insights</span>
              <h2>Revenue Forecast</h2>
            </div>
            <div className={styles.forecastContent}>
              <div className={styles.bigNumber}>$4.2M</div>
              <p className={styles.trend}>+12% from last quarter</p>
              <div className={styles.chartPlaceholder}>
                <div className={styles.bar} style={{height: '60%'}}></div>
                <div className={styles.bar} style={{height: '80%'}}></div>
                <div className={styles.bar} style={{height: '100%', background: 'var(--color-primary)'}}></div>
                <div className={styles.bar} style={{height: '40%'}}></div>
              </div>
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <span className="material-icons-outlined">pending_actions</span>
              <h2>Recent Activity</h2>
            </div>
            <ul className={styles.activityList}>
              <li>
                <div className={styles.activityIcon}>C</div>
                <div className={styles.activityDetails}>
                  <strong>Call with Sarah Connor</strong>
                  <span>Cyberdyne Systems • 2 hours ago</span>
                </div>
              </li>
              <li>
                <div className={styles.activityIcon}>E</div>
                <div className={styles.activityDetails}>
                  <strong>Email sent to John Doe</strong>
                  <span>Initech • 5 hours ago</span>
                </div>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
