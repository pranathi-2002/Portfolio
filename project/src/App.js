import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      {/* Header */}
      <header className="header">
        <h1>Kadaverugula Pranathi</h1>
        <p> React | Java | MySQL | SpringBoot</p>
      </header>

      {/* About */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          I am a passionate developer interested in building web applications
          using React and Java. I enjoy learning new technologies and applying
          them to real-world projects.
        </p>
      </section>

      {/* Projects */}
      <section className="section">
        <h2>Projects</h2>

        <div className="project">
          <h3>Weather App (React,HTML,CSS)</h3>
          <p>
           Built a responsive web app that fetches live weather data via API.
           Display temperature,conditions,humidity, and wind speed for any searched city
          </p>
        </div>

        <div className="project">
          <h3>Login Form (HTML,CSS,Javascript)</h3>
          <p>
           Develpoed a secure and user friendly login form with clilent side validation.
           Incorporated password masking,error handling and clean UI for smooth authentication.
          </p>
        </div>

        <div className="project">
          <h3>Hotel Booking System (Java & MySQL)</h3>
          <p>
            A hotel booking system developed using Java with MySQL database
            integration.
            Designed stored procedures for booking,updating room status,and payment handling.
            Implementing reservation tracking with check-in/check-out,guest history,room availability reports using sql queries
          </p>
        </div>
      </section>
      {/* Internship */}
<section className="section">
  <h2>Internship</h2>

  <div className="project">
    <h3>PacketPrep – Internship</h3>
    <p><strong>Duration:</strong> 9 Months</p>
    <p>
      Completed a 9-month internship at PacketPrep where I gained hands-on
      experience in web development concepts, problem-solving, and project-based
      learning. Worked on frontend development using React and improved coding
      and technical skills.
    </p>
  </div>
</section>


      {/* Contact */}
      <section className="section">
        <h2>Contact</h2>
        <p>Email: kpranathi2002@gmail.com</p>
        <p>GitHub: github.com/pranathi-2002</p>
        <p>LinkedIn: linkedin.com/in/kadaverugula-pranathi</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Kadaverugula Pranathi</p>
      </footer>
    </div>
  );
}

export default App;
