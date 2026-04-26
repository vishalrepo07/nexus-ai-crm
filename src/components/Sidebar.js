'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: 'space_dashboard' },
    { name: 'Intelligence', path: '/intelligence', icon: 'auto_awesome' },
    { name: 'Pipeline', path: '/pipeline', icon: 'insights' },
    { name: 'Contacts', path: '/contacts', icon: 'group' },
    { name: 'Accounts', path: '/accounts', icon: 'business' },
    { name: 'Reports', path: '/reports', icon: 'analytics' },
  ];

  const bottomItems = [
    { name: 'Help Center', path: '/help', icon: 'help' },
    { name: 'Archive', path: '/archive', icon: 'history' },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <h2>Alexandria</h2>
      </div>
      
      <nav className={styles.nav}>
        <div className={styles.navGroup}>
          {navItems.map(item => (
            <Link 
              key={item.name} 
              href={item.path}
              className={`${styles.navItem} ${pathname === item.path ? styles.active : ''}`}
            >
              <span className="material-icons-outlined">{item.icon}</span>
              <span className={styles.navText}>{item.name}</span>
            </Link>
          ))}
        </div>

        <div className={styles.navGroup}>
          {bottomItems.map(item => (
            <Link 
              key={item.name} 
              href={item.path}
              className={`${styles.navItem} ${pathname === item.path ? styles.active : ''}`}
            >
              <span className="material-icons-outlined">{item.icon}</span>
              <span className={styles.navText}>{item.name}</span>
            </Link>
          ))}
        </div>
      </nav>
    </aside>
  );
}
