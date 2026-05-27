import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
    const firstVariant = product.variants?.[0] ?? {};
    const imageUrl = firstVariant.image ?? './img/products/placeholder.jpg';
    // const originalPrice = product.price ?? 0;
    // const finalPrice = product.finalPrice ?? product.price ?? 0;

    return (
        <article className={styles.card}>
            <div className={styles.card__img}>
                <img src={imageUrl} alt={product.name} />
                <div className={styles.card__like}>
                    <button className={styles.card__likeButton}>
                        <svg>
                            <use href="./img/icons.svg#icon-heart"></use>
                        </svg>
                    </button>
                </div>
                <div className={styles.card__sizes}>
                    <span className={styles.card__size}>XS</span>
                    <span className={styles.card__size + ' ' + styles.active}>S</span>
                    <span className={styles.card__size + ' ' + styles.disabled}>M</span>
                    <span className={styles.card__size}>L</span>
                    <span className={styles.card__size}>XL</span>
                </div>
                <div className={styles.card__colors}>
                    <span className={styles.card__color + ' ' + styles.active}></span>
                    <span className={styles.card__color}></span>
                    <span className={styles.card__color}></span>
                </div>
            </div>
            <h3 className={styles.card__title}>{product.name}</h3>
            <div className={styles.card__prices}>
                <span className={styles.card__price}>${product.finalPrice}</span>
                <span className={styles.card__oldPrice}>${product.price}</span>
                <span className={styles.card__discount}>{product.discount}% OFF</span>
            </div>
            <button className={styles.card__button}>Add to Cart</button>
        </article>
    );
};

export default ProductCard;
