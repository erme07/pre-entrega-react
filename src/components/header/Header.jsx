import Logo from "../Logo";
import Nav from "./Nav";

import styles from "./header.module.css"

const Header = () => {
    return (
        <header className={styles.header}>
            <div className="container">
                <Logo heading="h1"/>
                <Nav />
            </div>
        </header>
    )
}

export default Header