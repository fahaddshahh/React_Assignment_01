import React from 'react';
import './App.css';

function App() {
  return (
    <div className="container">
      
      {/* Main Heading */}
      <h1 className="name">Fahad Ali Shah</h1>

      {/* Short Introduction */}
      <p className="bio">
        I am a passionate web developer currently learning React.
        I enjoy building modern and user-friendly web applications.
      </p>

      {/* Image */}
      <img
        src="https://via.placeholder.com/150"
        alt="Profile"
        className="profile-img"
      />

      {/* Skills Section */}
      <h2>Skills</h2>
      <ul className="skills">
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React</li>
      </ul>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Fahad Ali Shah. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;