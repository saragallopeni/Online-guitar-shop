import SecondLogo from "../Logo/secondlogo";
import styles from "./header.module.css"

function Header() {

  return (
    <div className={styles.header} >
      <div className={styles.splitheader}>
        <div className={styles.headertext}>
          <h1>
            Browse top quality <span>Guitars</span> online
          </h1>
          <p>Explore 50k+ latest collections of branded guitars online with VibeStrings.</p>
        </div>

        <div className={styles.headerimage}>
          <img src="/guitar.png"></img>
          <div style={{position: 'absolute', top: '65vh',left: '15vw'}}><SecondLogo ></SecondLogo></div>
          
        </div>
          

        </div>
    </div>
  );
}

export default Header;
