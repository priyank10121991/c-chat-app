import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const features = [
  ["01", "Live messaging", "Messages appear instantly for everyone connected to the chat."],
  ["02", "Account access", "Sign up or log in with an existing account."],
  ["03", "Connection status", "See whether the chat is connected before sending a message."]
];
const stack = ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT"];

export default function Home() {
  return (
    <div className="home-page">
      <header className="home-nav">
        <Link className="home-brand" to="/"><span className="home-mark">C</span> C Chat</Link>
        <Link className="home-nav-link" to="/login">Login</Link>
      </header>
      <main className="home-main">
        <section className="home-hero">
          <div>
            <span className="home-kicker">FULL-STACK PROJECT</span>
            <h1>Real-time chat,<br /><span>built with MERN.</span></h1>
            <p>C Chat is a live messaging application where connected users can exchange messages instantly.</p>
            <div className="home-actions">
              <Link className="home-primary" to="/login">Try the chat →</Link>
              <a className="home-secondary" href="#how-it-works">How it works</a>
            </div>
          </div>
          <div className="home-preview" aria-label="Illustration of a chat conversation">
            <div className="preview-head"><span className="home-mark">C</span><div><strong>C Chat</strong><small>Conversation preview</small></div></div>
            <div className="preview-bubble">Hi! Ready to test the chat?</div>
            <div className="preview-bubble mine">Yes, messages arrive in real time!</div>
            <div className="preview-input">Message composer <span>➤</span></div>
          </div>
        </section>
        <section id="how-it-works" className="home-section">
          <span className="home-kicker">PROJECT WALKTHROUGH</span>
          <h2>How it works</h2>
          <div className="home-grid">
            {features.map(([n, title, desc]) => <article className="home-card" key={n}><span className="home-step">{n}</span><h3>{title}</h3><p>{desc}</p></article>)}
          </div>
          <p className="home-instructions">Open the login page, choose Demo User 1 in one browser and Demo User 2 in another browser or private window. Send a message and watch it appear in both.</p>
        </section>
        <section className="home-section">
          <h2>Technology stack</h2>
          <div className="home-tags">{stack.map(item => <span key={item}>{item}</span>)}</div>
          <p>React renders the interface, Express handles account APIs, MongoDB stores user accounts, JWT is used for login, and Socket.IO broadcasts live messages.</p>
        </section>
        <section className="home-section home-about">
          <span className="home-kicker">ABOUT THE DEVELOPER</span>
          <h2>Priyank Jain</h2>
          <p>Full Stack Developer with experience in React.js, Node.js, JavaScript and web application development. This project demonstrates frontend, backend, authentication and real-time communication in one application.</p>
          <a className="home-secondary" href="https://priyank-jain.netlify.app/" target="_blank" rel="noreferrer">View portfolio ↗</a>
        </section>
      </main>
      <footer className="home-footer">C Chat · Developed by Priyank Jain</footer>
    </div>
  );
}
