import styles from "./Subscribe.module.css"

const Subscribe = () => {
    return (
        <section className={styles.subscribe}>
            <div className={`container ${styles.subscribe__container}`}>
                <h2 className={styles.subscribe__title}>JOIN SHOPPING COMMUNITY TO <span className={styles.subscribe__highlight}>GET MONTHLY PROMO</span></h2>
                <p className={styles.subscribe__text}>Type your email down below and be young wild generation</p>
                <form action="" className={styles.subscribe__form}>
                    <input
                        type="email"
                        className={styles.subscribe__input}
                        placeholder="Add your email here"
                    />
                    <button type="submit" className={styles.subscribe__button}>SEND</button>
                </form>
            </div>
        </section>
    )
}

export default Subscribe;