// import "./Main.css";
import NewsCardList from "../NewsCardList/NewsCardList";
import mockNews from "../../utils/mockNews";

function Main() {
  return (
    <main className="main">
      <NewsCardList articles={mockNews} />
    </main>
  );
}

export default Main;
