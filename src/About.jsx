import "./About.css";

function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        <h1 className="about-title">About This Project</h1>

        <p className="about-intro">
          This project is a React.js application built to demonstrate
          client-side routing using React Router.
        </p>

        <p className="about-intro">
          It allows navigation between different pages without reloading
          the browser, providing a smooth single-page application (SPA)
          experience.
        </p>

        <div className="about-content">
          <div className="about-card">
            <h2>⚛ Technologies Used</h2>
            <ul>
              <li>React.js</li>
              <li>React Router DOM</li>
              <li>CSS Styling</li>
              <li>Node.js & npm</li>
            </ul>
          </div>

          <div className="about-card">
            <h2>🚀 Project Features</h2>
            <ul>
              <li>Navigation between pages</li>
              <li>Reusable components</li>
              <li>Clean and simple UI</li>
              <li>Single Page Application behavior</li>
            </ul>
          </div>

          <div className="about-card">
            <h2>🎯 Purpose</h2>
            <p>
              This project helps in understanding the fundamentals of
              frontend development using React.js and modern routing techniques.
            </p>
          </div>
        </div>

        <div className="about-footer">
          <p>Built with dedication while learning modern frontend development.</p>
        </div>
      </div>
    </section>
  );
}

export default About;
