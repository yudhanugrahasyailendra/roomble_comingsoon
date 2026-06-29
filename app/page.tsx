import ChaosStream from "./components/ChaosStream";
import Headline from "./components/Headline";
import ProKontraCards from "./components/ProKontraCards";
import styles from "./coming-soon.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.bgGrid} />
      <div className={styles.bgGlow} />

      <div className={styles.wrap}>
        <div className={styles.icon}>
          <div className={styles.iconGrid}>
            <div className={styles.idot} />
            <div className={styles.idot} />
            <div className={styles.idot} />
            <div className={styles.idot} />
          </div>
        </div>

        <Headline />

        <p className={styles.kicker}>
          Ruang diskusi yang harusnya udah ada dari dulu.
        </p>

        <div className={styles.demo}>
          <div className={styles.demoHead}>
            <div className={`${styles.dh} ${styles.dhChaos}`}>
              ✕ &nbsp;Kolom Komentar
            </div>
            <div className={styles.dsep} />
            <div className={`${styles.dh} ${styles.dhRoomble}`}>
              ✓ &nbsp;Yang Sedang Kami Bangun
            </div>
          </div>

          <div className={styles.demoBody}>
            <ChaosStream />
            <div className={styles.dsep} />
            <ProKontraCards />
          </div>
        </div>

        <div className={styles.csRow}>
          <div className={styles.csLine} />
          <div className={styles.csDot} />
          <span className={styles.csText}>Coming Soon</span>
          <div className={styles.csDot} />
          <div className={styles.csLine} />
        </div>
      </div>
    </div>
  );
}
