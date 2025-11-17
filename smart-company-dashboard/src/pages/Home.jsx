import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <h1>Smart Company Dashboard</h1>
        <p>Build product features, manage projects, and showcase your React skills.</p>
        <div>
          <Link to="/login"><button>Get Started</button></Link>
          <Link to="/about"><button className="btn-outline">About</button></Link>
        </div>
      </section>
    </main>
  );
}
