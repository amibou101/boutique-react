import { formatPrix } from "../utils/format.js";

const ProductCard = ({ titre, prix, image, remise, stock, onAjouter }) => {
  return (
    <article className="card">
      {remise > 10 && <span className="badge badge-promo">Promo</span>}
      {stock < 10 && <span className="badge badge-stock">Stock limité</span>}
      <img src={image} alt={titre} />
      <h3>{titre}</h3>
      <p>{formatPrix(prix)}</p>
      <button onClick={onAjouter}>Ajouter au panier</button>
    </article>
  );
};

export default ProductCard;