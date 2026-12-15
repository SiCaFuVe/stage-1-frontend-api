import { useState } from "react";
import "./SearchForm.css";

function SearchForm({ onSearch }) {
  const [keyword, setKeyword] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedKeyword = keyword.trim();

    if (!trimmedKeyword) {
      setError("Please enter a keyword");
      return;
    }
    setError("");
    onSearch(trimmedKeyword);
  };

  return (
    <section className="search">
      <h1 className="search__title">What&apos;s going on in the world?</h1>

      <p className="search__subtitle">
        Find the latest news on any topic and save them in your personal
        account.
      </p>

      <form className="search__form" onSubmit={handleSubmit}>
        <input
          className="search__input"
          type="text"
          placeholder="Enter topic"
          value={keyword}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "search-error" : undefined}
          onChange={(event) => {
            setKeyword(event.target.value);
            setError("");
          }}
        />

        <button className="search__button" type="submit">
          Search
        </button>
      </form>
      {error && (
        <span className="search__error" id="search-error" role="alert">
          {error}
        </span>
      )}
    </section>
  );
}

export default SearchForm;
