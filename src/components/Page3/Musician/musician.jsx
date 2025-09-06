import styles from "./musician.module.css";
function Musician ({ musicians }) {

    const two = musicians.slice(0, 2);

    return <div className={styles.music}>
         {two.map((m) => (
        <div className={styles.musician} key={m.name}>
          <img src={m.musicianImage} />
          <p>{m.name}</p>
        </div>
      ))}
    </div>
}

export default Musician;
