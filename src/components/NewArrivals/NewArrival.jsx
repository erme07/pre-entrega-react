
import {Link} from "react-router-dom"
import styles from "./NewArrival.module.css"
import NewArrivalItem from "./NewArrivalItem"

const arrivalItems = [
    {
        src: "./img/arrivals/arrival_a.webp",
        alt: "Hoodies & Sweetshirt",
        title: "Hoodies & Sweetshirt",
    },
    {
        src: "./img/arrivals/arrival_b.webp",
        alt: "Coats & Parkas",
        title: "Coats & Parkas",
    },
    {
        src: "./img/arrivals/arrival_c.webp",
        alt: "Tees & T-Shirt",
        title: "Tees & T-Shirt",
    },
]

const NewArrival = () => {
    return (
        <section className={styles.newArrival}>
            <div className={`container ${styles.newArrival__wrapper}`}>
                <div className={styles.newArrival__heading}>
                    <h2 className={styles.newArrival__title}>NEW <span className={styles.newArrival__titleHighlight}>
                        ARRIVALS
                        <svg className={styles.newArrival__shape} viewBox="0 0 100 32" preserveAspectRatio="none">
                            <use href="./img/icons.svg#shape"></use>
                        </svg>
                    </span></h2>
                </div>
                <div className={styles.newArrival__cards}>
                    {arrivalItems.map((item) => (
                        <NewArrivalItem
                            key={item.title}
                            href="#"
                            src={item.src}
                            alt={item.alt}
                            title={item.title}
                        />
                    ))}
                </div>
                <Link className={styles.newArrival__button} to="/products">
                    View All
                </Link>
            </div>
        </section>
    )
}

export default NewArrival;