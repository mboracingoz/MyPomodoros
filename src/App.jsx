import Header from './components/Header/Header';
import Modes from './components/Modes/Modes';
import TimerDisplay from './components/TimerDisplay/TimerDisplay';
import Controls from './components/Controls/Controls';
import MusicPanel from './components/MusicPanel/MusicPanel';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.appContainer}>
      <main className={styles.layoutWrapper}>
        <Header />
        <Modes />
        <TimerDisplay />
        <Controls />
        <MusicPanel />
      </main>
    </div>
  );
}

export default App;
