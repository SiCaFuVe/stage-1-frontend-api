import "./Header.css";
import Navigation from "../Navigation/Navigation";
import SearchForm from "../SearchForm/SearchForm";

function Header({ onSearch, onSignIn, isLoggedIn, currentUser, onLogout }) {
  return (
    <header className="header">
      <Navigation
        onSignIn={onSignIn}
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        onLogout={onLogout}
      />
      <SearchForm onSearch={onSearch} />
    </header>
  );
}

export default Header;
