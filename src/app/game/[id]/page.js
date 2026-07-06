import Navbar from '@/components/Navbar';
import styles from './page.module.css';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';

export default async function GameDetails({ params }) {
  const { id } = await params;
  
  const game = await prisma.game.findUnique({
    where: { id }
  });

  if (!game) {
    notFound();
  }

  // Generate mock download links for demonstration
  // In a real scenario, these could be stored in a separate table
  const downloadLinks = [
    { part: 'الجزء 1', size: 'Unknown', url: game.downloadUrl },
  ];

  return (
    <main className={styles.main}>
      <Navbar />
      
      <div className={styles.heroBanner}>
        <div className={styles.bannerOverlay}></div>
        <img src={game.image} alt={game.title} className={styles.bannerImage} />
      </div>

      <div className={`container ${styles.contentContainer}`}>
        <div className={styles.gameHeader}>
          <div className={styles.gamePoster}>
             <img src={game.image} alt={game.title} />
          </div>
          <div className={styles.gameInfo}>
            <span className={styles.consoleBadge}>{game.console}</span>
            <h1 className={styles.title}>{game.title}</h1>
            <p className={styles.description}>{game.description}</p>
            <div className={styles.metaInfo}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>حجم اللعبة:</span>
                <span className={styles.metaValue}>{game.size}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>تاريخ الإضافة:</span>
                <span className={styles.metaValue}>{new Date(game.createdAt).toLocaleDateString('ar-EG')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.downloadSection}>
          <h2 className={styles.sectionTitle}>روابط التحميل المباشرة</h2>
          <div className={styles.downloadGrid}>
            {downloadLinks.map((link, idx) => (
              <div key={idx} className={`${styles.downloadCard} glass-panel`}>
                <div className={styles.downloadInfo}>
                  <span className={styles.partName}>{link.part}</span>
                  <span className={styles.partSize}>مباشر</span>
                </div>
                <a href={link.url} target="_blank" rel="noopener noreferrer" className={`btn btn-primary ${styles.downloadBtn}`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '8px'}}>
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                  تحميل
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
