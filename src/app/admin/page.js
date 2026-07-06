import Navbar from '@/components/Navbar';
import styles from './page.module.css';
import { prisma } from '@/lib/prisma';
import { deleteGame } from './actions';
import AddGameForm from './AddGameForm';

export default async function AdminPanel() {
  const games = await prisma.game.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <main className={styles.main}>
      <Navbar />
      <div className="container" style={{ padding: '60px 20px' }}>
        <div className={styles.adminHeader}>
          <h1 className={styles.title}>لوحة التحكم</h1>
        </div>
        
        <div className={styles.dashboard}>
          <div className={`glass-panel ${styles.statCard}`}>
            <h3 className={styles.statTitle}>إجمالي الألعاب</h3>
            <p className={styles.statValue}>{games.length}</p>
          </div>
        </div>

        <div className={styles.panels}>
          <div className={`glass-panel ${styles.formContainer}`}>
            <h2 className={styles.panelTitle}>إضافة لعبة جديدة</h2>
            <AddGameForm />
          </div>

          <div className={`glass-panel ${styles.tableContainer}`}>
            <div className={styles.tableHeader}>
              <h2>إدارة الألعاب</h2>
            </div>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>صورة</th>
                  <th>اسم اللعبة</th>
                  <th>المنصة</th>
                  <th>الحجم</th>
                  <th>إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {games.map(game => (
                  <tr key={game.id}>
                    <td><img src={game.image} alt="Game" className={styles.tableImg} /></td>
                    <td style={{fontWeight: 'bold'}}>{game.title}</td>
                    <td><span className={styles.badge}>{game.console}</span></td>
                    <td>{game.size}</td>
                    <td>
                      <form action={async () => {
                        'use server'
                        await deleteGame(game.id)
                      }}>
                        <button type="submit" className={`${styles.actionBtn} ${styles.deleteBtn}`}>حذف</button>
                      </form>
                    </td>
                  </tr>
                ))}
                {games.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{textAlign: 'center', color: '#999'}}>لا توجد ألعاب مضافة حالياً.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
