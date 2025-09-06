import styles from "./vibestrings.module.css"

function VibeStrings(){
    return <div className={styles.vibes}>
        <h1 style={{marginBottom:  '5%', fontWeight: '400'}}>Why try <span >VibeStrings?</span></h1>
        <div className={styles.three}>
            <div>
                <div className={styles.img}><img src="/category-2.png"></img></div>
                <h1>Smooth Browsing</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
            <div>
                <div className={styles.img}><img src="/empty-wallet-tick.png"></img></div>
                <h1>EASY Delivery</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
            <div>
                <div className={styles.img}><img src="/group.png"></img></div>
                <h1>SwiFT PAYMENTS</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
        </div>
    </div>
}

export default VibeStrings;