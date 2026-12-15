import "./NewsCard.css";

function NewsCard({
  article,
  isSaved,
  onSaveArticle,
  isLoggedIn,
  isSavedPage = false,
}) {
  return (
    <article className="card">
      <div className="card__image-container">
        <img
          className="card__image"
          src={article.urlToImage}
          alt={article.title}
        />
        {isSavedPage && (
          <span className="card__keyword">{article.keyword}</span>
        )}

        {isSavedPage ? (
          <>
            <button
              className="card__delete"
              type="button"
              aria-label="Remove from saved"
              onClick={() => onSaveArticle(article)}
            />
            <span className="card__tooltip">Remove from saved</span>
          </>
        ) : (
          <>
            <button
              className={`card__bookmark ${
                isSaved ? "card__bookmark_saved" : ""
              } ${!isLoggedIn ? "card__bookmark_inactive" : ""}`}
              type="button"
              aria-label={
                !isLoggedIn
                  ? "Sign in to save articles"
                  : isSaved
                    ? "Remove saved article"
                    : "Save article"
              }
              aria-pressed={isSaved}
              aria-disabled={!isLoggedIn}
              onClick={() => {
                if (isLoggedIn) {
                  onSaveArticle(article);
                }
              }}
            />

            {!isLoggedIn && (
              <span className="card__tooltip">Sign in to save articles</span>
            )}
          </>
        )}
      </div>

      <div className="card__content">
        <p className="card__date">
          {new Date(article.publishedAt).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
            timeZone: "UTC",
          })}
        </p>
        <h3 className="card__title">{article.title}</h3>

        <p className="card__description">{article.description}</p>

        <p className="card__source">{article.source?.name}</p>
      </div>
    </article>
  );
}

export default NewsCard;
