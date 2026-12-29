
function ProductCard({ product }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <p>Price: {product.price} DH</p>
    </div>
  );
}

export default ProductCard;
