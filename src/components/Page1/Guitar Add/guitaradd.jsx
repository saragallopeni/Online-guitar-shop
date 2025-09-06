
import styles from "./guitaradd.module.css";
function GuitarAdd(){
    return <div className={styles.add}>
        <div className={styles.twocol}>
            <div>
                <h1>Browse and buy your <span>favorite guitars </span>with VibeStrings.</h1>
            </div>
            <div className={styles.appsstore}>
                <div className={styles.appstore}><img src="/googleplay.png"></img></div>
                <div className={styles.appstore}><img src="/appstore.png"></img></div>
            </div>
        </div>
        <div className={styles.twoimg}> 
            <div className={styles.orangeball}>
            <div className={`${styles.phone} ${styles.firstphone}`} style={{backgroundImage: `url("/guitars3.png")`, backgroundPosition: 'center'}}></div>
            <div className={`${styles.phone} ${styles.secondphone}`} style={{backgroundImage: `url("/guitars1.png")`, backgroundPosition: 'center'}}></div>   
            </div>
        </div>  
    </div>
}

export default GuitarAdd;