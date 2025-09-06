import styles from "./logo.module.css";

function Logo() {
  return (
    <div className={styles.logo}>
      <div className={styles.halfcircleright}></div>
      <div className={styles.halfcircleleft}></div>
      <div className={styles.text}>VibeStrings</div>
    </div>
  );
}

export default Logo;
