import "./App.css";
import Header from "../Header/Header";
import LoginModal from "../LoginModal/LoginModal";
import RegisterModal from "../RegisterModal/RegisterModal";
import SuccessModal from "../SuccessModal/SuccessModal";
import Main from "../Main/Main";
import About from "../About/About";
import Footer from "../Footer/Footer";
import SavedArticles from "../SavedArticles/SavedArticles";
import { getNews } from "../../utils/newsApi";
import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { register, authorize, checkToken } from "../../utils/auth";
import { getItems, saveArticle, deleteArticle } from "../../utils/api";

function App() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [savedArticles, setSavedArticles] = useState([]);
  const [activeModal, setActiveModal] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem("jwt");

    if (!token) {
      setIsAuthChecking(false);
      return;
    }

    checkToken(token)
      .then((response) => {
        setCurrentUser(response.data);
        setIsLoggedIn(true);
      })
      .catch((error) => {
        console.error("Token error:", error);
        localStorage.removeItem("jwt");
        localStorage.removeItem("currentUser");
      })
      .finally(() => {
        setIsAuthChecking(false);
      });
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      getItems()
        .then((data) => {
          setSavedArticles(data);
        })
        .catch((error) => {
          console.error("Error loading saved articles:", error);
        });
    }
  }, [isLoggedIn]);

  const handleSignUpClick = () => {
    setActiveModal("signup");
  };

  const handleSearch = (keyword) => {
    setIsLoading(true);
    setHasSearched(true);
    setHasError(false);
    setArticles([]);

    getNews(keyword, import.meta.env.VITE_NEWS_API_KEY)
      .then((data) => {
        const articlesWithKeyword = data.articles.map((article) => ({
          ...article,
          keyword: keyword,
        }));
        setArticles(articlesWithKeyword);
      })
      .catch((error) => {
        console.error("NewsAPI error:", error);
        setHasError(true);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };
  const handleSaveArticle = (article) => {
    if (!isLoggedIn) {
      return;
    }

    const existingArticle = savedArticles.find(
      (savedArticle) => savedArticle.url === article.url,
    );

    if (existingArticle) {
      deleteArticle(existingArticle._id)
        .then(() => {
          setSavedArticles((previousArticles) =>
            previousArticles.filter(
              (savedArticle) => savedArticle._id !== existingArticle._id,
            ),
          );
        })
        .catch((error) => {
          console.error("Error deleting article:", error);
        });
    } else {
      saveArticle(article)
        .then((newArticle) => {
          setSavedArticles((previousArticles) => [
            ...previousArticles,
            newArticle,
          ]);
        })
        .catch((error) => {
          console.error("Error saving article:", error);
        });
    }
  };

  const handleSignInClick = () => {
    setActiveModal("signin");
  };

  const handleCloseModal = () => {
    setActiveModal("");
  };

  const handleLogin = ({ email, password }) => {
    authorize(email, password)
      .then(({ token }) => {
        localStorage.setItem("jwt", token);
        return checkToken(token);
      })
      .then((response) => {
        setCurrentUser(response.data);
        setIsLoggedIn(true);
        handleCloseModal();
      })
      .catch((error) => {
        console.error("Login error:", error);
        localStorage.removeItem("jwt");
        localStorage.removeItem("currentUser");
      });
  };

  const handleRegister = ({ name, email, password }) => {
    register(name, email, password)
      .then(() => {
        setActiveModal("success");
      })
      .catch((error) => {
        console.error("Registration error:", error);
      });
  };

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    localStorage.removeItem("currentUser");

    setIsLoggedIn(false);
    setCurrentUser(null);
    setSavedArticles([]);
  };

  return (
    <div className="page">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header
                onSearch={handleSearch}
                onSignIn={handleSignInClick}
                isLoggedIn={isLoggedIn}
                currentUser={currentUser}
                onLogout={handleLogout}
              />
              <Main
                articles={articles}
                isLoading={isLoading}
                isLoggedIn={isLoggedIn}
                hasSearched={hasSearched}
                hasError={hasError}
                savedArticles={savedArticles}
                onSaveArticle={handleSaveArticle}
              />
              <About />
            </>
          }
        />
        <Route
          path="/saved-news"
          element={
            isAuthChecking ? null : isLoggedIn ? (
              <SavedArticles
                savedArticles={savedArticles}
                currentUser={currentUser}
                isLoggedIn={isLoggedIn}
                onLogout={handleLogout}
                onSaveArticle={handleSaveArticle}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>

      <Footer />

      <LoginModal
        isOpen={activeModal === "signin"}
        onClose={handleCloseModal}
        onLogin={handleLogin}
        onSignUp={handleSignUpClick}
      />

      <RegisterModal
        isOpen={activeModal === "signup"}
        onClose={handleCloseModal}
        onRegister={handleRegister}
        onSignIn={handleSignInClick}
      />

      <SuccessModal
        isOpen={activeModal === "success"}
        onClose={handleCloseModal}
        onSignIn={handleSignInClick}
      />
    </div>
  );
}

export default App;
