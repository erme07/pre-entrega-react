import CartDisplay from "./CartDisplay";
import { Link } from "react-router-dom";
import styles from "./nav.module.css"

const Nav = () => {
    return (
        <nav className={styles.nav}>
            <ul className={styles.nav__menu}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/products">Products</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>
            <CartDisplay />
        </nav>
        
    );
};

export default Nav;