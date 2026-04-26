import styles from './page.module.css';

export default function Pipeline() {
  const columns = [
    {
      title: 'Lead',
      deals: [
        { name: 'Aetherius Expansion', value: '$1.2M', company: 'Aetherius' },
        { name: 'Nexus Data Integration', value: '$850k', company: 'Nexus' }
      ]
    },
    {
      title: 'Qualified',
      deals: [
        { name: 'Vanguard Security Audit', value: '$2.1M', company: 'Vanguard' }
      ]
    },
    {
      title: 'Proposal',
      alert: 'AI Note: Stakeholder engagement dropped 40% in last 7 days. Competitor activity likely.',
      deals: [
        { name: 'Horizon Cloud Migration', value: '$3.5M', company: 'Horizon' },
        { name: 'Meridian Network Refresh', value: '$1.8M', company: 'Meridian' }
      ]
    },
    {
      title: 'Negotiation',
      alertError: 'At Risk: Sentiment analysis on recent emails indicates budget concerns. Recommend immediate executive alignment.',
      deals: [
        { name: 'Starlight Global Revamp', value: '$2.95M', company: 'Starlight' }
      ]
    },
    {
      title: 'Closed',
      deals: []
    }
  ];

  return (
    <div className={styles.pipeline}>
      <header className={styles.header}>
        <h1 className={styles.title}>Q3 Enterprise Pipeline</h1>
        <p className={styles.subtitle}>Total Value: $12.4M &bull; 14 Active Deals</p>
      </header>

      <div className={styles.board}>
        {columns.map((col, index) => (
          <div key={index} className={styles.column}>
            <div className={styles.columnHeader}>
              <h3>{col.title}</h3>
              <span className={styles.dealCount}>{col.deals.length}</span>
            </div>
            
            {col.alert && (
              <div className={styles.alertInfo}>
                <span className="material-icons-outlined">info</span>
                <p>{col.alert}</p>
              </div>
            )}
            
            {col.alertError && (
              <div className={styles.alertError}>
                <span className="material-icons-outlined">warning</span>
                <p>{col.alertError}</p>
              </div>
            )}

            <div className={styles.dealList}>
              {col.deals.map((deal, i) => (
                <div key={i} className={styles.dealCard}>
                  <h4>{deal.name}</h4>
                  <div className={styles.dealMeta}>
                    <span>{deal.company}</span>
                    <strong className={styles.dealValue}>{deal.value}</strong>
                  </div>
                </div>
              ))}
              {col.title === 'Closed' && col.deals.length === 0 && (
                <div className={styles.emptyDropzone}>
                  Drag deals here to close
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
