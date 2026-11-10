import "./App.css";
import Header from "../Header/Header";
import Main from "../Main/Main";
import About from "../About/About";
import Footer from "../Footer/Footer";
import Preloader from "../Preloader/Preloader";
import { getNews } from "../../utils/newsApi";
import { useState } from "react";

function App() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleSearch = (keyword) => {
    setIsLoading(true);
    setHasSearched(true);
    setHasError(false);
    setArticles([]);

    getNews(keyword, import.meta.env.VITE_NEWS_API_KEY)
      .then((data) => {
        setArticles(data.articles);
      })
      .catch((error) => {
        console.error("NewsAPI error:", error);
        setHasError(true);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <div className="page">
      <Header onSearch={handleSearch} />
      <Main
        articles={articles}
        isLoading={isLoading}
        hasSearched={hasSearched}
        hasError={hasError}
      />
      <About />
      <Footer />
    </div>
  );
}

export default App;
