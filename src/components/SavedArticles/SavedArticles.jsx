import "./SavedArticles.css";
import Navigation from "../Navigation/Navigation";
import NewsCard from "../NewsCard/NewsCard";

function SavedArticles({
  savedArticles,
  currentUser,
  isLoggedIn,
  onLogout,
  onSaveArticle,
}) {
  // Count keywords
  const keywordCounts = {};

  savedArticles.forEach((article) => {
    if (article.keyword) {
      const keyword = article.keyword;

      keywordCounts[keyword] = (keywordCounts[keyword] || 0) + 1;
    }
  });

  // Sort keywords by frequency
  const keywords = Object.keys(keywordCounts).sort(
    (a, b) => keywordCounts[b] - keywordCounts[a],
  );

  // Format the keyword summary
  const keywordSummary =
    keywords.length > 3
      ? `${keywords[0]}, ${keywords[1]}, and ${keywords.length - 2} other`
      : keywords.join(", ");

  return (
    <>
      <header className="saved-articles__header">
        <Navigation
          isLoggedIn={isLoggedIn}
          currentUser={currentUser}
          onLogout={onLogout}
        />
      </header>

      <main className="saved-articles">
        <section className="saved-articles__info">
          <p className="saved-articles__subtitle">Saved articles</p>

          <h1 className="saved-articles__title">
            {currentUser?.name}, you have {savedArticles.length} saved{" "}
            {savedArticles.length === 1 ? "article" : "articles"}
          </h1>

          {keywords.length > 0 && (
            <p className="saved-articles__keywords">
              By keywords: <strong>{keywordSummary}</strong>
            </p>
          )}
        </section>

        <section className="saved-articles__results">
          <div className="saved-articles__cards">
            {savedArticles.map((article) => (
              <NewsCard
                key={article.url}
                article={article}
                isSaved={true}
                onSaveArticle={onSaveArticle}
                isLoggedIn={isLoggedIn}
                isSavedPage={true}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default SavedArticles;
