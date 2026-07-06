'use client'
import { addGame } from './actions';
import styles from './page.module.css';

export default function AddGameForm() {
  return (
    <form action={addGame} className={styles.form}>
      <input type="text" name="title" placeholder="اسم اللعبة" required className={styles.input} />
      <input type="text" name="console" placeholder="المنصة (مثل PS5)" required className={styles.input} />
      <input type="text" name="size" placeholder="الحجم (مثل 80 GB)" required className={styles.input} />
      <input type="url" name="image" placeholder="رابط صورة الغلاف" required className={styles.input} />
      <input type="url" name="downloadUrl" placeholder="رابط التحميل المباشر" required className={styles.input} />
      <textarea name="description" placeholder="وصف اللعبة..." required className={styles.textarea}></textarea>
      <button type="submit" className="btn btn-primary" style={{width: '100%'}}>حفظ اللعبة</button>
    </form>
  );
}
