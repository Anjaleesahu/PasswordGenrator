
import React from "react";
import Header from "./components/Header";
import PasswordGenerator from "./components/PasswordGenerator";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="hero">
          <span className="hero-tag">✦ SMART SECURITY TOOL</span>
          <h1>
            Create Stronger <br />
            <span>Passwords.</span>
          </h1>
          <p>
            Generate secure, random passwords to protect
            your digital world.
          </p>
        </div>

        <PasswordGenerator />
      </main>

      <footer>
        Secure your digital life • Password Generator
      </footer>
    </div>
  );
}

export default App;
