import "./Navigation.css";
import logoutWhite from "../../assets/logoutWhite.svg";
import logoutBlack from "../../assets/logoutBlack.svg";
import { NavLink, useLocation } from "react-router-dom";

function Navigation({ onSignIn, isLoggedIn, currentUser, onLogout }) {
  const location = useLocation();
  const isSavedPage = location.pathname === "/saved-news";

  return (
    <nav className={`navigation ${isSavedPage ? "navigation_light" : ""}`}>
      <span className="navigation__logo">NewsExplorer</span>

      <div className="navigation__links">
        <NavLink
          className={({ isActive }) =>
            `navigation__link ${isActive ? "navigation__link_active" : ""}`
          }
          to="/"
          end
        >
          Home
        </NavLink>

        {isLoggedIn ? (
          <>
            <NavLink
              className={({ isActive }) =>
                `navigation__link ${isActive ? "navigation__link_active" : ""}`
              }
              to="/saved-news"
            >
              Saved articles
            </NavLink>

            <button
              className="navigation__button navigation__button_logout"
              type="button"
              onClick={onLogout}
              aria-label="Log out"
            >
              {currentUser?.name}
              <img
                className="navigation__logout-icon"
                src={isSavedPage ? logoutBlack : logoutWhite}
                alt=""
              />
            </button>
          </>
        ) : (
          <button
            className="navigation__button"
            type="button"
            onClick={onSignIn}
          >
            Sign in
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navigation;
