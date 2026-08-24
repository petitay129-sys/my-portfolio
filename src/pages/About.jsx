export default function About() {
    return (
      <section className="page">
        <div className="page-header">
          <p className="eyebrow">ABOUT ME</p>
          <h1>About & Resume</h1>
          <p>
            A short introduction to my background, skills, and education.
          </p>
        </div>
  
        <div className="about-grid">
          <div className="card">
            <h2>My Story</h2>
            <p>
              I am a college student currently developing my skills in
              programming and web development. I enjoy learning how software
              works and building projects that solve practical problems.
            </p>
  
            <p>
              Throughout my studies, I have worked with HTML, CSS, JavaScript,
              React, and other technologies. My goal is to continue improving
              my technical skills while gaining experience creating useful
              and user-friendly applications.
            </p>
          </div>
  
          <div className="card">
            <h2>Education</h2>
            <h3>Bachelor's Degree in Computer Science</h3>
            <p>University of Cabuyao / University</p>
            <p>2024 – Present</p>
  
            <h3>Relevant Coursework</h3>
            <ul>
              <li>Web Development</li>
              <li>Application Development</li>
              <li>Programming Fundamentals</li>
              <li>Emerging Technologies</li>
            </ul>
          </div>
        </div>
  
        <div className="card skills-card">
          <h2>Technical Skills</h2>
  
          <div className="skills">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>React Router</span>
            <span>Git</span>
            <span>GitHub</span>
            <span>Vite</span>
            <span>Responsive Design</span>
          </div>
        </div>
      </section>
    );
  }