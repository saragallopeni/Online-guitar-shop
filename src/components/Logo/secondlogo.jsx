import styles from "./secondlogo.module.css";

function Second() {
  return (
    <div className={styles.logo}>
      <div className={styles.halfcircleright}></div>
      <div className={styles.halfcircleleft}></div>
    </div>
  );
}

export default Second;
