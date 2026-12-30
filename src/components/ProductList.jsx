import ProductCard from "./ProductCard.jsx";

const ProductList = ({ produits }) => {
  return (
    <div className="products">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          titre={produit.title}
          prix={produit.price}
          image={produit.thumbnail}
        />
      ))}
    </div>
  );
};

export default ProductList;