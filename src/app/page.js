import Navbar from '@/components/Navbar';
import GameCard from '@/components/GameCard';
import styles from './page.module.css';
import { prisma } from '@/lib/prisma';

export default async function Home() {
  const games = await prisma.game.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <main className={styles.main}>
      <Navbar />
      
      <div className={styles.heroSection}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              عالم <span className={styles.highlight}>PlayStation</span> بين يديك
            </h1>
            <p className={styles.heroSubtitle}>
              حمل أحدث الألعاب وأكثرها طلباً بصيغة PKG بروابط مباشرة وتدعم الاستكمال، بأعلى سرعة ممكنة وبأمان تام.
            </p>
            <div className={styles.heroButtons}>
              <a href="#games" className="btn btn-primary">تصفح الألعاب</a>
              <a href="#" className="btn btn-accent">طريقة التثبيت</a>
            </div>
          </div>
        </div>
      </div>

      <div id="games" className="container" style={{ padding: '60px 20px', paddingBottom: '100px' }}>
        <h2 className={styles.sectionTitle}>أحدث الإضافات</h2>
        {games.length === 0 ? (
          <p style={{textAlign: 'center', color: '#999', padding: '40px'}}>لا توجد ألعاب حالياً. أضف بعض الألعاب من لوحة التحكم.</p>
        ) : (
          <div className="grid grid-cols-auto">
            {games.map(game => (
              <GameCard key={game.id} {...game} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
