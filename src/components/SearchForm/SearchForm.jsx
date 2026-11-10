import { useState } from "react";
import "./SearchForm.css";

function SearchForm({ onSearch }) {
  const [keyword, setKeyword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedKeyword = keyword.trim();

    if (!trimmedKeyword) {
      return;
    }

    onSearch(trimmedKeyword);
  };

  return (
    <section className="search">
      <h1 className="search__title">What's going on in the world?</h1>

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
          onChange={(event) => setKeyword(event.target.value)}
        />

        <button className="search__button" type="submit">
          Search
        </button>
      </form>
    </section>
  );
}

export default SearchForm;
