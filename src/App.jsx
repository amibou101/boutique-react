import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ProductCard from "./components/ProductCard.jsx";
import "./App.css";

const App = () => {
  return (
    <>
      <Header />
      <main className="products">
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </main>
      <Footer />
    </>
  );
};

export default App;