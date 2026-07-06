import Link from 'next/link';
import styles from './GameCard.module.css';

export default function GameCard({ id, title, console, image, size }) {
  return (
    <Link href={`/game/${id}`} className={styles.cardWrapper}>
      <div className={`${styles.card} glass-panel`}>
        <div className={styles.imageContainer}>
          <img src={image} alt={title} className={styles.image} />
          <span className={styles.consoleBadge}>{console}</span>
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>{title}</h3>
          <div className={styles.meta}>
            <span className={styles.size}>{size}</span>
            <span className={styles.downloadIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
