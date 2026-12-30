const ProductCard = () => {
  return (
    <article className="card">
      <img
        src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
        alt="Mascara Lash Princess"
      />
      <h3>Mascara Lash Princess</h3>
      <p>9.99 €</p>
      <button>Ajouter au panier</button>
    </article>
  );
};

export default ProductCard;