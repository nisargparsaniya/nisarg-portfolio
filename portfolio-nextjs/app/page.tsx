// "use client" tells Next.js this page uses interactive browser features (like buttons and local storage)
"use client";

// Import React hooks to manage our Dark Mode state
import { useState, useEffect } from "react";

export default function Portfolio() {
  // useState creates a memory variable for our theme. Default is 'light'
  const [theme, setTheme] = useState("light");

  // useEffect runs ONCE when the page loads. It checks if the user previously saved a dark theme.
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setTheme("dark");
      document.body.classList.add("dark-theme");
    }
  }, []);

  // This function runs when the moon/sun icon is clicked
  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      document.body.classList.add("dark-theme");
      localStorage.setItem("theme", "dark");
    } else {
      setTheme("light");
      document.body.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <>
      {/* HEADER SECTION */}
      <header>
        <div className="container">
          <div className="logo">
            <h1>Nisarg</h1>
          </div>
          <nav>
            <ul className="nav-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          {/* onClick triggers our toggleTheme function above */}
          <div className="theme-toggle" onClick={toggleTheme}>
            <i className="fas fa-moon"></i>
            <i className="fas fa-sun"></i>
            <div className="toggle-ball"></div>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Hello, I'm <span className="highlight">Nisarg Parsaniya</span></h1>
            <h2>Computer Science Engineer</h2>
            <p>Passionate about creating innovative solutions through code</p>
            <div className="hero-btns">
              <a href="#contact" className="btn primary-btn">Contact Me</a>
              <a href="#projects" className="btn secondary-btn">View Projects</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-img-container">
              <div className="profile-img-placeholder">
                <img src="https://res.cloudinary.com/dxtx1kkwy/image/upload/v1752916912/cropped_circle_image_svys8e.png" alt="Nisarg Parsaniya" />
              </div>
            </div>
          </div>
          <div className="scroll-down">
            <a href="#about" className="scroll-down-btn">
              <span></span><span></span><span></span>
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-header">
            <h2>About Me</h2>
            <div className="underline"></div>
          </div>
          <div className="about-content">
            <div className="about-text">
              {/* Notice how inline styles use double curly braces in React */}
              <p style={{ color: "green" }}>
                I'm a passionate Computer Science student, eager to apply my skills in C, Python, and Java to create innovative web solutions. My coursework has provided me with a strong foundation in software development and problem-solving, and I'm always looking for new challenges to expand my knowledge.
              </p>
              <div className="personal-info">
                <div className="info-item">
                  <span className="info-title">Name:</span>
                  <span className="info-detail">Nisarg Parsaniya</span>
                </div>
                <div className="info-item">
                  <span className="info-title">Email:</span>
                  <span className="info-detail">nisargparsaniya@gmail.com</span>
                </div>
                <div className="info-item">
                  <span className="info-title">Location:</span>
                  <span className="info-detail">Junagadh, India</span>
                </div>
                <div className="info-item">
                  <span className="info-title">Availability:</span>
                  <span className="info-detail">Available for Hiring</span>
                </div>
              </div>
              <a href="https://drive.google.com/uc?export=download&id=1KN5mMHwfmw6zlApIhvDjzZwNDJpUvRcQ" className="btn primary-btn">Download CV</a>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION (Shortened slightly for speed, but logic is identical) */}
      <section id="skills" className="skills">
        <div className="container">
          <div className="section-header">
            <h2>My Skills</h2>
            <div className="underline"></div>
          </div>
          <div className="skills-content">
            <div className="skill-category">
              <h3>Programming Languages</h3>
              <div className="skills-grid">
                <div className="skill-item">
                  <div className="skill-icon"><i className="fas fa-c"></i></div>
                  <h4>C</h4>
                  <div className="skill-progress"><div className="progress-bar" style={{ width: "80%" }}></div></div>
                </div>
                <div className="skill-item">
                  <div className="skill-icon"><i className="fab fa-python"></i></div>
                  <h4>Python</h4>
                  <div className="skill-progress"><div className="progress-bar" style={{ width: "75%" }}></div></div>
                </div>
                <div className="skill-item">
                  <div className="skill-icon"><i className="fab fa-java"></i></div>
                  <h4>Java</h4>
                  <div className="skill-progress"><div className="progress-bar" style={{ width: "65%" }}></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="projects">
        <div className="container">
          <div className="section-header">
            <h2>My Projects</h2>
            <div className="underline"></div>
          </div>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-img">
                <div className="project-img-placeholder"><i className="fas fa-code"></i></div>
              </div>
              <div className="project-info">
                <h3>Portfolio Website</h3>
                <p>A fully responsive portfolio website</p>
                <div className="project-tech">
                  <span>Next.js</span><span>React</span><span>Tailwind</span>
                </div>
                <div className="project-links">
                  <a href="https://nisargparsaniya.onrender.com" className="btn small-btn"><i className="fas fa-external-link-alt"></i> Demo</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <p>&copy; 2026 Nisarg Parsaniya. All Rights Reserved.</p>
            <div className="back-to-top">
              <a href="#home"><i className="fas fa-arrow-up" style={{ color: "aliceblue" }}></i></a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}