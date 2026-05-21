import styles from "./socialBar.module.css"

const SocialBar = () => {
    return (
        <div className={styles.socialBar}>
            <span className={styles.socialBar__item}>
                <svg>
                    <use href="../../public/img/icons.svg#fb"></use>
                </svg>
            </span>
            <span className={styles.socialBar__item}>
                <svg>
                    <use href="../../public/img/icons.svg#ig"></use>
                </svg>
            </span>
            <span className={styles.socialBar__item}>
                <svg>
                    <use href="../../public/img/icons.svg#tw"></use>
                </svg>
            </span>
            <span className={styles.socialBar__item}>
                <svg>
                    <use href="../../public/img/icons.svg#ln"></use>
                </svg>
            </span>
        </div>
        );
};

export default SocialBar;