import "./App.css";
import Header from "../Header/Header";
import About from "../About/About";
import Footer from "../Footer/Footer";

function App() {
  return (
    <div className="page">
      <Header />

      <main className="main">
        <About />
      </main>

      <Footer />
    </div>
  );
}

export default App;
