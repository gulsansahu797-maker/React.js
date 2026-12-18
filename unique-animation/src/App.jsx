
import React, { useState } from "react";
import "./App.css";

function App() {
  const [active, setActive] = useState(0);

  const services = [
    { icon: "✦", title: "Creative Design", text: "Build beautiful digital experiences." },
    { icon: "◈", title: "Web Development", text: "Create powerful modern websites." },
    { icon: "◎", title: "Future Technology", text: "Explore the next generation of tech." }
  ];

  return (
    <div className="app">
      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      <nav className="navbar">
        <h2>GU<span>L</span>SAN</h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </div>
        <button className="nav-btn">Let's Talk ↗</button>
      </nav>

      <main id="home" className="hero">
        <div className="hero-content">
          <p className="tag">✦ THE FUTURE STARTS HERE</p>

          <h1>
            DESIGN THE
            <br />
            <span>IMPOSSIBLE.</span>
          </h1>

          <p className="description">
            We transform creative ideas into extraordinary
            digital experiences with technology and imagination.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-btn">
              Explore More ↗
            </a>
            <a href="#about" className="secondary-btn">
              Discover Us
            </a>
          </div>
        </div>

        <div className="orb-container">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orb">
            <div className="orb-inner"></div>
          </div>
          <div className="floating-label">CREATIVITY ✦</div>
          <div className="floating-number">01 / 03</div>
        </div>
      </main>

      <section id="services" className="services">
        <p className="tag">WHAT WE CREATE</p>
        <h2>Our <span>Capabilities</span></h2>

        <div className="service-grid">
          {services.map((item, index) => (
            <div
              className={`service-card ${active === index ? "active" : ""}`}
              key={item.title}
              onMouseEnter={() => setActive(index)}
            >
              <div className="card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="card-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="about">
        <h2>Think Beyond <span>Limits.</span></h2>
        <p>Innovation has no boundaries. Neither do we.</p>
      </section>

      <footer>
        <h2> GULSAN</h2>
        <p>© 2026 GULSAN. Made for the future.</p>
      </footer>
    </div>
  );
}

export default App;
