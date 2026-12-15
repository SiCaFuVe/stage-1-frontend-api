import "./Navigation.css";
import logoutWhite from "../../assets/logoutWhite.svg";
import logoutBlack from "../../assets/logoutBlack.svg";
import menuWhite from "../../assets/menu.svg";
import menuBlack from "../../assets/menuBlack.svg";
import closeIcon from "../../assets/return.svg";
import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";

function Navigation({ onSignIn, isLoggedIn, currentUser, onLogout }) {
  const location = useLocation();
  const isSavedPage = location.pathname === "/saved-news";
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggleMenu = () => {
    setIsMenuOpen((previousState) => !previousState);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`navigation
    ${isSavedPage ? "navigation_light" : ""}
    ${isMenuOpen ? "navigation_open" : ""}`}
    >
      <span className="navigation__logo">NewsExplorer</span>
      <button
        className="navigation__menu-button"
        type="button"
        onClick={handleToggleMenu}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
      >
        <img
          className="navigation__menu-icon"
          src={isMenuOpen ? closeIcon : isSavedPage ? menuBlack : menuWhite}
          alt=""
        />
      </button>

      <div
        className={`navigation__links ${
          isMenuOpen ? "navigation__links_open" : ""
        }`}
      >
        <NavLink
          className={({ isActive }) =>
            `navigation__link ${isActive ? "navigation__link_active" : ""}`
          }
          to="/"
          end
          onClick={handleCloseMenu}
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
              onClick={handleCloseMenu}
            >
              Saved articles
            </NavLink>

            <button
              className="navigation__button navigation__button_logout"
              type="button"
              onClick={() => {
                handleCloseMenu();
                onLogout();
              }}
              aria-label="Log out"
            >
              {currentUser?.name}
              <img
                className="navigation__logout-icon"
                src={isSavedPage && !isMenuOpen ? logoutBlack : logoutWhite}
                alt=""
              />
            </button>
          </>
        ) : (
          <button
            className="navigation__button"
            type="button"
            onClick={() => {
              handleCloseMenu();
              onSignIn();
            }}
          >
            Sign in
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navigation;
