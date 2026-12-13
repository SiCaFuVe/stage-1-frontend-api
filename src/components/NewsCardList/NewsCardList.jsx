import { useState, useEffect } from "react";
import "./NewsCardList.css";
import NewsCard from "../NewsCard/NewsCard";

function NewsCardList({ articles, savedArticles, onSaveArticle, isLoggedIn }) {
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    setVisibleCount(3);
  }, [articles]);

  const visibleArticles = articles.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((previousCount) => previousCount + 3);
  };

  return (
    <section className="news-card-list">
      <h2 className="news-card-list__title">Search results</h2>

      <div className="news-card-list__cards">
        {visibleArticles.map((article, index) => (
          <NewsCard
            key={`${article.url}-${index}`}
            article={article}
            isLoggedIn={isLoggedIn}
            isSaved={savedArticles.some(
              (savedArticle) => savedArticle.url === article.url,
            )}
            onSaveArticle={onSaveArticle}
          />
        ))}
      </div>

      {visibleCount < articles.length && (
        <button
          className="news-card-list__more"
          type="button"
          onClick={handleShowMore}
        >
          Show more
        </button>
      )}
    </section>
  );
}

export default NewsCardList;
