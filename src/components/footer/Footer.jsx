
import Logo from "../Logo";
import SocialBar from "./SocialBar";
import Staff from "./Staff";

import styles from "./Footer.module.css"

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footer__block}>
                    <Logo heading="h2"/>
                    <p>Complete your style with awesome <br className="hidden lg:block"/>clothes from us.</p>
                    <SocialBar/>
                </div>
                <Staff />
            </div>
            <div className={styles.subfooter}>
                <div className="container">
                    <span>Copyright © 2026. All rights reserved.</span>
                    <ul className={styles.subfooter__menu}>
                        <li>Terms and Conditions</li>
                        <li>Privacy Policies</li>
                    </ul>
                </div>
                </div>
        </footer>
    );
};

export default Footer;