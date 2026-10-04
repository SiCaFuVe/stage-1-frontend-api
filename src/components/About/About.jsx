import "./About.css";
import SiCaFuVe from "../../assets/SiCaFuVe.png";

function About() {
  return (
    <section className="about">
      <img className="about__image" src={SiCaFuVe} alt="Carolina Fuentes" />

      <div className="about__content">
        <h2 className="about__title">About the author</h2>

        <p className="about__text">
          Your information about yourself will go here.
        </p>
      </div>
    </section>
  );
}

export default About;
