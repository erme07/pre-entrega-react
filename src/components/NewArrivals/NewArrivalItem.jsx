import styles from "./NewArrival.module.css"

const NewArrivalItem = ({ href = "#", src, alt, title }) => {
    return (
        <div className={styles.newArrival__card}>
            <a href={href}>
                <img src={src} alt={alt} className={styles.newArrival__cardImage} />
            </a>
            <div className={styles.newArrival__cardBody}>
                <a href={href}>
                    <h3 className={styles.newArrival__cardTitle}>{title}</h3>
                </a>
                <span className={styles.newArrival__cardSubtitle}>Explore Now!</span>
                <svg className={styles.newArrival__arrow} viewBox="0 0 30 20" preserveAspectRatio="xMidYMid meet">
                    <use href="./img/icons.svg#arrow-right"></use>
                </svg>
            </div>
        </div>
    )
}

export default NewArrivalItem;
