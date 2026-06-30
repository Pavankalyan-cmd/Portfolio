# Pavankalyan Vandanapu

**Software Developer** | Hyderabad, India
+91 9705121603 · vandanapupavan1@gmail.com · [LinkedIn: Pavankalyan Vandanapu](https://www.linkedin.com/) · [GitHub: Pavankalyan-cmd](https://github.com/Pavankalyan-cmd)

---

## Professional Summary

Software Developer with ~1 year of professional experience building full-stack, AI-powered web applications for the pharmaceutical and life-sciences compliance domain. Proficient in **Python (FastAPI)** for designing asynchronous REST APIs and in **React** for responsive, component-driven UIs. Experienced integrating **Large Language Models** (Azure OpenAI, Google Gemini) with structured outputs, optimizing concurrent document-processing pipelines with `asyncio`, and working across **Azure Cosmos DB**, **Azure Blob Storage**, and **Microsoft Graph/SharePoint**. Comfortable across the full SDLC — debugging, refactoring, performance tuning, and Dockerized deployment — and collaborating in an Agile team to ship features end to end.

---

## Technical Skills

- **Languages:** Python, JavaScript (ES6+), HTML, CSS, SQL (basic)
- **Backend:** FastAPI, REST API design, asyncio (async/await, thread pools, concurrency), Pydantic / Pydantic Settings, Uvicorn
- **Frontend:** React (18/19), Material-UI (MUI), Tailwind CSS, Vite, Axios, react-router-dom, Framer Motion, react-pdf
- **AI / LLM:** Azure OpenAI (GPT-4o), Google Gemini (2.0/2.5), structured outputs, prompt engineering, multi-provider integration (OpenRouter, Ollama, vLLM)
- **Cloud & Integrations:** Microsoft Azure (Cosmos DB, Blob Storage, SAS tokens), Microsoft Graph API, SharePoint
- **Databases:** Azure Cosmos DB (NoSQL), file-based / JSON storage
- **Authentication:** Okta OIDC (PKCE), Azure AD / Microsoft Entra ID (MSAL), OAuth2, Bearer/JWT tokens
- **Key Libraries:** PyMuPDF, pypdf / PyPDF2, python-pptx, rapidfuzz, pandas, openpyxl, xlsxwriter, BeautifulSoup, Selenium, aiohttp, httpx, loguru
- **DevOps & Tools:** Docker, Docker Compose (multi-stage builds), Nginx, uv, Git
- **Concepts:** Design patterns (Factory, Singleton, Dependency Injection), fuzzy string matching, web scraping, concurrent programming, Agile / SDLC

---

## Professional Experience

### Slickbit Technologies — Software Developer
*Hyderabad, India · Jun 2025 – Present*

Delivered full-stack features across three AI-powered document-processing platforms for the pharmaceutical compliance domain, owning work from FastAPI REST endpoints through React UIs and Dockerized deployment. Integrated LLMs with structured Pydantic-schema outputs and optimized asynchronous Python pipelines for responsive, concurrent processing.

**cGMP Shot — Regulatory Compliance Intelligence Platform**
*React · FastAPI · Azure Cosmos DB · Azure Blob Storage · Azure OpenAI / Gemini · Selenium · python-pptx · rapidfuzz · Okta · Docker*

- Built a React review-wizard UI (stepper-based draft review, include/exclude toggles, reports dashboard, vendor/config CSV management) backed by an Axios service layer.
- Designed FastAPI REST endpoints for draft generation, bulk toggle updates, report export, and configuration CRUD, with Pydantic request/response models.
- Implemented an AI summarization pipeline that extracts text from regulatory PDFs and returns structured compliance insights (title, summary, tags, bullets) via Azure OpenAI / Gemini structured outputs.
- Optimized vendor fuzzy-matching with a two-phase algorithm — a cheap token-overlap pre-filter before the costly RapidFuzz `token_set_ratio` (≥90) — avoiding O(N×M) Levenshtein cost on large alert tables.
- Engineered a `python-pptx` report generator with a character-budget paginator that splits long AI summaries onto "continued" slides to prevent template overflow.
- Secured private report downloads with on-demand Azure SAS tokens (10-minute expiry) and integrated Okta OIDC (PKCE) for frontend authentication.

**Trace AI — eCTD Hyperlink Remediation Platform**
*React 19 · FastAPI · PyMuPDF · Gemini 2.5 · Azure Cosmos DB · Microsoft Graph / SharePoint · Azure AD / MSAL · Docker*

- Built a multi-stage deterministic matching engine (exact dictionary lookup → decremental hierarchy search on eCTD section codes → substring → RapidFuzz fuzzy match ≥85%) to resolve PDF reference anchors to target files.
- Integrated Google Gemini 2.5 as a disambiguation fallback for ambiguous references, passing local anchor context and candidate targets and parsing structured Pydantic responses.
- Used PyMuPDF to extract blue-text spans (bitwise RGB detection within tolerance), resolve destination coordinates via TOC / named destinations, and inject hyperlinks with coordinate inversion (`y = page_height − y`) and `NewWindow: true` for eCTD compliance.
- Replaced recursive SharePoint directory crawls with Microsoft Graph Delta Sync, retrieving full folder trees in single calls and running per-sequence crawls in parallel to avoid 429 rate limits.
- Designed an Azure Cosmos DB single-container schema (`type` discriminator for run history vs. report batches) with an async batch-chunking scheme (200 items/doc via `asyncio.gather`) to stay under the 2 MB document limit.
- Integrated Azure AD SSO via MSAL and built an `xlsxwriter` multi-tab audit report (Auto-Linked / Flagged / Unidentified).

**Metadata Assist MVP — LLM Document Metadata Extractor**
*React · FastAPI · PyPDF2 · LLM Factory (Gemini / OpenRouter / Ollama / vLLM) · pandas · Nginx · Docker*

- Built an async batch extraction engine: PyPDF2 parsing offloaded with `asyncio.to_thread`, files processed in concurrent batches of 5 via `asyncio.gather(..., return_exceptions=True)` so one bad PDF can't crash the batch.
- Architected a configuration-driven LLM provider factory (Gemini, OpenRouter, Ollama, vLLM) allowing runtime backend swaps with no code changes.
- Implemented robust LLM-output handling: strict JSON-format prompting plus a fallback parser (first `{` → last `}`) and CSV-safety sanitization (commas → semicolons).
- Created a dynamic template manager (manual fields + CSV/Excel import via pandas) persisted as JSON, and a React file-explorer UI with client-side size validation.
- Packaged the service with multi-stage Docker and an Nginx reverse proxy tuned (`proxy_read_timeout 900s`) for long-running LLM batches to avoid 504 timeouts.

---

## Education

**B.Tech, Electrical Engineering** — Anurag Engineering College, Kodad, Telangana
*Sep 2021 – Apr 2024*

**Diploma, Electrical Engineering** — KITS Engineering College, Khammam, Telangana
*Jun 2016 – Aug 2021*

---

## Continuous Learning

- Frontend Development — Coursera
- JavaScript Basics — HackerRank
</content>
</invoke>
