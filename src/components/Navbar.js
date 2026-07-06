import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={`${styles.navbar} glass-panel`}>
      <div className="container">
        <div className={styles.navContent}>
          <Link href="/" className={styles.logo}>
            <span className={styles.ps}>PS</span>PKG
          </Link>
          
          <div className={styles.links}>
            <Link href="/" className={styles.link}>الرئيسية</Link>
            <Link href="/ps5" className={styles.link}>PS5</Link>
            <Link href="/ps4" className={styles.link}>PS4</Link>
            <Link href="/ps3" className={styles.link}>PS3</Link>
          </div>
          
          <div className={styles.search}>
            <input type="text" placeholder="ابحث عن لعبة..." className={styles.searchInput} />
          </div>
        </div>
      </div>
    </nav>
  );
}
