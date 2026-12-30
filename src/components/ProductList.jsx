import ProductCard from "./ProductCard.jsx";

const ProductList = ({ produits, onAjouter }) => {
  if (produits.length === 0) {
    return <p className="message">Aucun produit</p>;
  }

  return (
    <div className="products">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          titre={produit.title}
          prix={produit.price}
          image={produit.thumbnail}
          remise={produit.discountPercentage}
          stock={produit.stock}
          onAjouter={() => onAjouter(produit)}
        />
      ))}
    </div>
  );
};

export default ProductList;