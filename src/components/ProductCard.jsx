import { formatPrix } from "../utils/format.js";

const ProductCard = ({ titre, prix, image }) => {
  return (
    <article className="card">
      <img src={image} alt={titre} />
      <h3>{titre}</h3>
      <p>{formatPrix(prix)}</p>
      <button>Ajouter au panier</button>
    </article>
  );
};

export default ProductCard;