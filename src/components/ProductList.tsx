import type { Product } from "../types.ts";

type ProductListProps = {
    Products: Product[];
};

const ProductList = ({ Products }: ProductListProps) => {
    return (
        <div className="product-list">
            {Products.map((product) => (
                <div key={product.id} className="product-card">
                    <img src={product.image} alt={product.title} width={100} />
                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <p><strong>Category:</strong> {product.category}</p>
                    <p><strong>Price:</strong> ${product.price.toFixed(2)}</p>
                </div>
            ))}
        </div>
    );
};

export default ProductList;