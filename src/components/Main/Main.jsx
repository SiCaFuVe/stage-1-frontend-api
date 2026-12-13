import "./Main.css";
import NewsCardList from "../NewsCardList/NewsCardList";
import Preloader from "../Preloader/Preloader";

function Main({
  articles,
  isLoading,
  hasSearched,
  hasError,
  savedArticles,
  onSaveArticle,
  isLoggedIn,
}) {
  if (!hasSearched) {
    return null;
  }

  return (
    <main className="main">
      {isLoading ? (
        <Preloader />
      ) : hasError ? (
        <p className="main__error" role="alert">
          Sorry, something went wrong during the request. Please try again
          later.
        </p>
      ) : articles.length === 0 ? (
        <div className="main__nothing-found">
          <h2 className="main__nothing-found-title">Nothing found</h2>
          <p className="main__nothing-found-text">
            Sorry, but nothing matched your search terms.
          </p>
        </div>
      ) : (
        <NewsCardList
          articles={articles}
          savedArticles={savedArticles}
          onSaveArticle={onSaveArticle}
          isLoggedIn={isLoggedIn}
        />
      )}
    </main>
  );
}

export default Main;
