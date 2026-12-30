import { formatPrix } from "../utils/format.js";

const Panier = ({ articles, onSupprimer }) => {
  if (articles.length === 0) {
    return <p className="message">Votre panier est vide</p>;
  }

  const total = articles.reduce((somme, article) => somme + article.price, 0);

  return (
    <div className="panier">
      <ul>
        {articles.map((article) => (
          <li key={article.id}>
            <span className="panier-titre">{article.title}</span>
            <span>{formatPrix(article.price)}</span>
            <button onClick={() => onSupprimer(article.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
      <p className="panier-total">Total : {formatPrix(total)}</p>
    </div>
  );
};

export default Panier;