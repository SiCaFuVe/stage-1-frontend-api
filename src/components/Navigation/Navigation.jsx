import "./Navigation.css";

function Navigation() {
  return (
    <nav className="navigation">
      <span className="navigation__logo">NewsExplorer</span>

      <div className="navigation__links">
        <a className="navigation__link" href="/">
          Home
        </a>

        <button className="navigation__button" type="button">
          Sign in
        </button>
      </div>
    </nav>
  );
}

export default Navigation;
