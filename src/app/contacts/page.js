import styles from './page.module.css';

export default function Contacts() {
  const contacts = [
    { name: 'Sarah Connor', company: 'Cyberdyne Systems', role: 'CTO', score: 98, status: 'Active' },
    { name: 'John Doe', company: 'Initech', role: 'VP Engineering', score: 85, status: 'At Risk' },
    { name: 'Jane Smith', company: 'Globex Inc', role: 'CEO', score: 92, status: 'Active' },
    { name: 'Michael Scott', company: 'Dunder Mifflin', role: 'Regional Manager', score: 45, status: 'Cold' },
  ];

  return (
    <div className={styles.contacts}>
      <header className={styles.header}>
        <h1 className={styles.title}>Contacts Directory</h1>
        <p className={styles.subtitle}>Manage and segment your AI-scored relationship pipeline.</p>
        <button className={styles.btnPrimary}>+ Add Contact</button>
      </header>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Company & Role</th>
              <th>AI Score</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact, i) => (
              <tr key={i}>
                <td>
                  <div className={styles.contactNameContainer}>
                    <div className={styles.avatar}>{contact.name.charAt(0)}</div>
                    <strong>{contact.name}</strong>
                  </div>
                </td>
                <td>
                  <div className={styles.companyInfo}>
                    <span>{contact.company}</span>
                    <span className={styles.role}>{contact.role}</span>
                  </div>
                </td>
                <td>
                  <div className={styles.scoreContainer}>
                    <div className={styles.scoreBar}>
                      <div className={styles.scoreFill} style={{ width: `${contact.score}%`, backgroundColor: contact.score > 80 ? '#2e7d32' : contact.score > 60 ? '#f57c00' : 'var(--color-error)' }}></div>
                    </div>
                    <span>{contact.score}</span>
                  </div>
                </td>
                <td>
                  <span className={`${styles.statusBadge} ${styles[contact.status.replace(' ', '')]}`}>
                    {contact.status}
                  </span>
                </td>
                <td>
                  <button className={styles.iconBtn}><span className="material-icons-outlined">mail</span></button>
                  <button className={styles.iconBtn}><span className="material-icons-outlined">more_vert</span></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
