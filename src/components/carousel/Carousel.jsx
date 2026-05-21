
import styles from "./carousel.module.css"
import CarouselImages from "./CarouselImages"

const Carousel = () => {
    return (
        <section className={styles.carousel}>
            <div className="container">
                <div className={styles.carousel__inner}>
                    <CarouselImages />
                </div>
            </div>
        </section>
    );
}

export default Carousel;