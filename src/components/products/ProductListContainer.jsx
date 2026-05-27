import { useEffect, useState } from "react";

import SectionTitle from "./SectionTitle.jsx";
import ProductCard from "./ProductCard.jsx";

import styles from './ProductListContainer.module.css';

const ProductListContainer = () => {
  const [products, setProductos] = useState([]);

  useEffect(() => {
    fetch("./data/products.json")
      .then(res => res.json())
      .then(data => setProductos(data));
  }, []);

  return (
    <section className={`container ${styles.sectionProducts}`}>
      <SectionTitle />
      <div className={styles.productList}>
        {products.map(prod =>
          <ProductCard key={prod.id} product={prod} />
        )}
      </div>
    </section>
  );
};

export default ProductListContainer;