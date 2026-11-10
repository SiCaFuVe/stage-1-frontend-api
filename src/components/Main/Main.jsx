import "./Main.css";
import NewsCardList from "../NewsCardList/NewsCardList";
import Preloader from "../Preloader/Preloader";

function Main({ articles, isLoading, hasSearched, hasError }) {
  if (!hasSearched) {
    return null;
  }

  return (
    <main className="main">
      {isLoading ? (
        <Preloader />
      ) : hasError ? (
        <p className="main__error" role="alert">
          Sorry, something went wrong during the request. There may be a
          connection issue or the server may be down. Please try again later.
        </p>
      ) : articles.length === 0 ? (
        <div className="main__nothing-found">
          <h2 className="main__nothing-found-title">Nothing found</h2>
          <p className="main__nothing-found-text">
            Sorry, but nothing matched your search terms.
          </p>
        </div>
      ) : (
        <NewsCardList articles={articles} />
      )}
    </main>
  );
}

export default Main;
