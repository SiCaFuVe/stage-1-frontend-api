import "./Navigation.css";

function Navigation() {
  return (
    <nav className="navigation">
      <p className="navigation__logo">NewsExplorer</p>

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
