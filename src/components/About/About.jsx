import "./About.css";
import SiCaFuVe from "../../assets/SiCaFuVe.png";

function About() {
  return (
    <section className="about">
      <img className="about__image" src={SiCaFuVe} alt="Carolina Fuentes" />

      <div className="about__content">
        <h2 className="about__title">About the author</h2>

        <p className="about__text">
          Hi! I&apos;m Carolina, originally from Mexico and currently living in
          New York City. I&apos;m studying software engineering at TripleTen
          with the goal of transitioning into a career in tech. Throughout this
          journey, I&apos;ve been learning JavaScript, React, HTML, CSS,
          responsive web design, and API integration. I enjoy learning new
          technologies, solving problems, and seeing my ideas come to life
          through code. NewsExplorer is part of my journey as a developer, where
          I&apos;ve had the opportunity to put my knowledge into practice by
          building a responsive and interactive web application. I&apos;m
          excited to continue learning, growing, and exploring new opportunities
          in the tech industry.
        </p>
      </div>
    </section>
  );
}

export default About;
