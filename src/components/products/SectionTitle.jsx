import styles from "./sectionTitle.module.css";

const SectionTitle = () => {
    return (
        <div className={styles.section__header}>
            <h2 className={styles.section__title}>
                NEW <span className={styles.section__titleHighlight}>
                OFFERS
                <svg className={styles.section__titleShape}
                    viewBox="0 0 100 32"
                    preserveAspectRatio="none"
                >
                    <use href="./img/icons.svg#shape"></use>
                </svg>
                </span>
            </h2>
        </div>
    );
};

export default SectionTitle;
