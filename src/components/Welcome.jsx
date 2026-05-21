import styles from "./Welcome.module.css"

const Welcome = () => {
    return (
        <section className={styles.welcome}>
            <div className={`container ${styles.welcome__wrapper}`}>
                <div className={styles.welcome__card}>
                    <h2 className={styles.welcome__title}>
                        <span className={styles.welcome__titleHighlight}>
                            <span className={styles.welcome__titleText}>LET’S</span>
                        </span>
                        <span className={styles.welcome__titleBlock}>EXPLORE</span>
                        <span className={styles.welcome__titleHighlightAlt}>
                            <span className={styles.welcome__titleText}>UNIQUE</span>
                        </span>
                        <span className={styles.welcome__titleBlock}>CLOTHES.</span>
                    </h2>
                    <p className={styles.welcome__subtitle}>Live for Influential and Innovative fashion!</p>
                    <button className={styles.welcome__button}>Shop Now</button>
                    <svg width="56" height="51" className={`${styles.welcome__star} ${styles.welcome__starTopLeft}`}>
                        <use href="./img/icons.svg#star2"></use>
                    </svg>
                    <svg width="56" height="51" className={`${styles.welcome__star} ${styles.welcome__starBottomLeft}`}>
                        <use href="./img/icons.svg#star2"></use>
                    </svg>
                    <svg width="56" height="51" className={`${styles.welcome__star} ${styles.welcome__starTopRight}`}>
                        <use href="./img/icons.svg#star2"></use>
                    </svg>
                    <svg width="56" height="51" className={`${styles.welcome__star} ${styles.welcome__starBottomRight}`}>
                        <use href="./img/icons.svg#star2"></use>
                    </svg>
                </div>
            </div>
        </section>
    )
}

export default Welcome