import "./NewsCard.css";

function NewsCard({ article }) {
  return (
    <article className="card">
      <div className="card__image-container">
        <img
          className="card__image"
          src={article.urlToImage}
          alt={article.title}
        />

        <button
          className="card__bookmark"
          type="button"
          aria-label="Save article"
        />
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
