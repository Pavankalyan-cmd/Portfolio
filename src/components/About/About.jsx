import React from "react";

export default function About() {
  return (
    <div className="container-fluid abt" id="about">
      <div className="about">
        <div className="about1">
          <h2>Get to Know Me!</h2>
          <p>
            I’m a Software Developer specializing in full-stack web applications and AI-driven platforms. With a strong engineering foundation and about a year of professional experience at Slickbit Technologies, I focus on building robust Python (FastAPI) backends and dynamic, responsive React frontends.
          </p>
          <p>
            I am highly interested in the intersection of artificial intelligence and document automation, having engineered pipelines utilizing Azure OpenAI and Gemini 2.5 for structured information extraction, disambiguation matching, and compliance validation.
          </p>
          <p>
            I’m actively looking for opportunities to bring value to an Agile development team, tackle complex engineering challenges, and build scalable systems. If you have an opening that matches my profile, feel free to reach out!
          </p>
        </div>
        <div className="about2">
          <img
            src="/about_tech.jpg"
            alt="Pavankalyan About"
          />
        </div>
      </div>
    </div>
  );
}
