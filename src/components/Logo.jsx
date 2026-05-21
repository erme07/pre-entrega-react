import { Link } from "react-router-dom"
import styles from "./Logo.module.css"

const Logo = ({heading = 'h1'}) => {
    const HeadingTag = heading
    return (
        <Link to="/" className={styles.logo}>
            <svg className={styles.logo__icon}>
                <use href="../../public/img/icons.svg#logo"></use>
            </svg>
            <HeadingTag className={styles.logo__text}>FASHION</HeadingTag>
        </Link>
    )
}

export default Logo