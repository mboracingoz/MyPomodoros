import styles from './Modes.module.css';

export default function Modes() {
  return (
    <div className={styles.modesContainer}>
      <button className={`${styles.modeButton} ${styles.active}`}>Çalışma</button>
      <button className={styles.modeButton}>Kısa Mola</button>
      <button className={styles.modeButton}>Uzun Mola</button>
    </div>
  );
}
