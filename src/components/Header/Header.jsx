import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>🍅 Pomodoro</h1>
      <button className={styles.iconButton} title="Ayarlar" aria-label="Ayarlar">⚙️</button>
    </header>
  );
}
