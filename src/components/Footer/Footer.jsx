import Logo from "../Logo/Logo";
import styles from "./footer.module.css";

function Footer() {
  return (
    <div className={styles.footer}>
      <div className={styles.container}>
        
        <div className={styles.logopart}>
          <Logo></Logo>
          <div className={styles.logopart2}>
            <p><img src="/sms.png" alt="email"></img> Enquiry@VibeStrings.com</p>
            <p><img src="/location.png" alt="location" /> San Francisco</p>
         </div>
        </div>

        <div className={styles.section}>
          <h1 className={styles.heading}>Pages</h1>
          <p>Store</p>
          <p>Collections</p>
          <p>Support</p>
        </div>

        <div className={styles.section}>
          <h1 className={styles.heading}>Product</h1>
          <p>Terms</p>
          <p>Privacy Policy</p>
          <p>Copyright</p>
        </div>

        <div className={`${styles.section} ${styles.followus}`}>
          <h1 className={styles.heading}>FOLLOW US</h1>
          <div className={styles.followus1}>
          <img src="/Facebook.png" alt="facebook" />
          <img src="/Twitter.png" alt="twitter" />
          <img src="/Instagram.png" alt="instagram" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
