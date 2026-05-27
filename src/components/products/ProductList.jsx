// ItemList.jsx
import ProductCard from './ProductCard.jsx';

const ItemList = ({ products }) => {
    return (
        <>
            {products.map(prod =>
                <ProductCard key={prod.id} product={prod} />
            )}
        </>
    );
};

export default ItemList;