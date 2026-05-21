import styles from "./carousel.module.css"

const sponsorNames = [
    "sponsor_a",
    "sponsor_b",
    "sponsor_c",
    "sponsor_d",
    "sponsor_e",
    "sponsor_f",
]

const CarouselImages = () => {
    const images = [...sponsorNames, ...sponsorNames]
    return (
        <>
            {images.map((name, index) => (
                <img
                    key={`${name}-${index}`}
                    src={`./img/sponsors/${name}.png`}
                    alt={`${name.replace("_", " ")} logo`}
                    className={styles.carousel__img}
                />
            ))}
        </>
    )
}

export default CarouselImages
