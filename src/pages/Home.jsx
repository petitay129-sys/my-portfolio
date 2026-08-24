import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="hero page">
      <div className="hero-content">
        <p className="eyebrow">HELLO, I'M</p>

        <h1>Angela</h1>

        <h2>Computer Science Student & Aspiring Developer</h2>

        <p className="hero-text">
          Welcome to my personal portfolio. I am a student interested in
          web development, software development, and emerging technologies.
          This website showcases some of the projects I have created while
          developing my programming and problem-solving skills.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="button primary">
            View My Projects
          </Link>

          <Link to="/about" className="button secondary">
            About Me
          </Link>
        </div>
      </div>
    </section>
  );
}