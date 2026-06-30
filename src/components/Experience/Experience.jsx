import React, { useState } from "react";

export default function Experience() {
  const [activeTab, setActiveTab] = useState(0);

  const jobs = [
    {
      company: "Slickbit Technologies",
      role: "Software Developer",
      duration: "Jun 2025 – Present",
      project: "cGMP Shot — Regulatory Compliance Intelligence Platform",
      tech: ["React", "FastAPI", "Azure Cosmos DB", "Azure Blob Storage", "Azure OpenAI", "Google Gemini", "Selenium", "RapidFuzz", "Okta OIDC", "Docker"],
      achievements: [
        "Built a React review-wizard UI (stepper-based draft review, toggles, reports dashboard, vendor config management) backed by Axios.",
        "Designed FastAPI REST endpoints for draft generation, report export, and configuration CRUD with Pydantic request/response validation.",
        "Implemented an AI summarization pipeline extracting text from regulatory PDFs and returning structured insights via Azure OpenAI / Gemini structured outputs.",
        "Optimized vendor fuzzy-matching with a two-phase pre-filtering algorithm, avoiding O(N×M) Levenshtein cost on large alert tables.",
        "Engineered a python-pptx report generator with a character-budget paginator that splits long AI summaries to prevent template overflow.",
        "Secured private report downloads with on-demand Azure SAS tokens (10-minute expiry) and integrated Okta OIDC (PKCE) for authentication."
      ]
    },
    {
      company: "Slickbit Technologies",
      role: "Software Developer",
      duration: "Jun 2025 – Present",
      project: "Trace AI (Extedo POC) — eCTD Hyperlink Remediation Platform",
      tech: ["React 19", "FastAPI", "PyMuPDF", "Gemini 2.5", "Azure Cosmos DB", "Microsoft Graph", "SharePoint", "Azure AD / MSAL", "Docker"],
      achievements: [
        "Built a multi-stage deterministic matching engine (dictionary lookup → decremental hierarchy search on eCTD section codes → substring → RapidFuzz fuzzy match ≥85%) to resolve PDF reference anchors.",
        "Integrated Google Gemini 2.5 as a disambiguation fallback for ambiguous references, parsing structured Pydantic responses.",
        "Used PyMuPDF to extract blue-text spans within bitwise RGB tolerance, resolve destinations via TOC, and inject compliant hyperlinks with coordinate inversion (y = page_height - y).",
        "Replaced recursive SharePoint directory crawls with Microsoft Graph Delta Sync, running per-sequence crawls in parallel to avoid API rate limits.",
        "Designed an Azure Cosmos DB single-container schema with an async batch-chunking scheme (200 items/doc via asyncio.gather) to stay under the 2 MB limit.",
        "Integrated Azure AD SSO via MSAL and built a custom xlsxwriter multi-tab audit report (Auto-Linked / Flagged / Unidentified)."
      ]
    },
    {
      company: "Slickbit Technologies",
      role: "Software Developer",
      duration: "Jun 2025 – Present",
      project: "Metadata Assist MVP — LLM Document Metadata Extractor",
      tech: ["React", "FastAPI", "PyPDF2", "LLM Factory (Gemini / OpenRouter / Ollama / vLLM)", "Pandas", "Nginx", "Docker"],
      achievements: [
        "Built an async batch extraction engine offloading PyPDF2 parsing to asyncio.to_thread, processing concurrent batches of 5 via asyncio.gather.",
        "Architected a configuration-driven LLM provider factory (Gemini, OpenRouter, Ollama, vLLM) allowing runtime backend swaps with no code changes.",
        "Implemented robust LLM-output handling with strict JSON prompting, fallback parser (first '{' to last '}'), and CSV-safety sanitization.",
        "Created a dynamic template manager persisted as JSON, and a React file-explorer UI with client-side size validation.",
        "Packaged the service with multi-stage Docker and Nginx reverse proxy tuned (proxy_read_timeout 900s) for long-running LLM batches to avoid 504 timeouts."
      ]
    }
  ];

  return (
    <div className="container-fluid exp-section" id="Experience">
      <div>
        <h1 className="project-title mx-4">Work Experience</h1>
        <div className="lines"></div>
      </div>
      <div className="exp-container mt-5">
        {/* Left: Tab selectors */}
        <div className="exp-tabs">
          {jobs.map((job, idx) => (
            <button
              key={idx}
              className={`exp-tab-btn ${activeTab === idx ? "active" : ""}`}
              onClick={() => setActiveTab(idx)}
            >
              {job.project.split(" — ")[0]}
            </button>
          ))}
        </div>

        {/* Right: Content details */}
        <div className="exp-content">
          <div className="d-flex justify-content-between align-items-start flex-wrap mb-2">
            <div>
              <h2 className="exp-role">{jobs[activeTab].role}</h2>
              <h4 className="exp-company">{jobs[activeTab].company}</h4>
            </div>
            <span className="exp-duration">{jobs[activeTab].duration}</span>
          </div>
          <h5 className="mb-3 text-white" style={{ fontWeight: 600 }}>
            {jobs[activeTab].project}
          </h5>

          {/* Tech stack badges */}
          <div className="exp-tech-stack">
            {jobs[activeTab].tech.map((techItem, idx) => (
              <span key={idx} className="exp-tech-tag">
                {techItem}
              </span>
            ))}
          </div>

          {/* Achievements bullets */}
          <ul className="exp-details">
            {jobs[activeTab].achievements.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
