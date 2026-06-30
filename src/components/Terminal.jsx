import React, { useState, useRef, useEffect } from "react";

export default function Terminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState([
    { text: "System Initialized. Type 'help' for a list of available commands.", type: "system" },
  ]);
  const [inputVal, setInputVal] = useState("");
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, history]);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [history]);

  const handleCommand = (e) => {
    if (e.key !== "Enter") return;

    const trimmedCmd = inputVal.trim().toLowerCase();
    const newHistory = [...history, { text: `Guest@pavankalyan.v:~# ${inputVal}`, type: "command" }];

    if (trimmedCmd === "") {
      setHistory(newHistory);
      setInputVal("");
      return;
    }

    let reply = "";
    let replyType = "output";

    switch (trimmedCmd) {
      case "help":
        reply = `Available commands:
  about       - Brief professional summary
  skills      - Key technical stack categorized
  experience  - Detail about Slickbit Technologies experience
  projects    - Personal projects breakdown
  clear       - Clear screen history
  exit        - Close HUD terminal`;
        break;
      case "about":
        reply = `Pavankalyan Vandanapu - Software Developer based in Hyderabad, India.
Specializes in designing async FastAPI backends, building component-driven React UIs,
and integrating Large Language Models (Azure OpenAI, Gemini) into compliance systems.`;
        break;
      case "skills":
        reply = `Technical Stack:
  [Backend]  FastAPI, Python (asyncio), REST APIs, Pydantic
  [Frontend] React, Material-UI (MUI), Tailwind CSS, Vite
  [AI / LLM] Azure OpenAI, Google Gemini, Structured outputs, Prompt engineering
  [DevOps]   Docker, Docker Compose, Nginx, Microsoft Graph Delta Sync`;
        break;
      case "experience":
        reply = `Software Developer @ Slickbit Technologies (Jun 2025 - Present):
  - cGMP Shot: Built review-wizard React interface and FastAPI summarization pipeline.
  - Trace AI: Engineered a hierarchy matching engine and resolved PDF hyperlinks using PyMuPDF.
  - Metadata Assist: Architected async batch PDF extraction engine handling concurrent loads.`;
        break;
      case "projects":
        reply = `Featured personal builds:
  - ExpenseWise : Expense tracking & Recharts charts (React & Django)
  - Todooo      : MERN stack task editor with cookie session control
  - Pixella     : Streamlit & Gemini-powered picture summarizer
  - CineZone    : Movie query engine using vanilla JS & Movie APIs`;
        break;
      case "clear":
        setHistory([]);
        setInputVal("");
        return;
      case "exit":
        setIsOpen(false);
        setInputVal("");
        return;
      default:
        reply = `Command not found: '${trimmedCmd}'. Type 'help' for instructions.`;
        replyType = "error";
    }

    setHistory([...newHistory, { text: reply, type: replyType }]);
    setInputVal("");
  };

  return (
    <>
      {/* Floating CLI Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-modern-primary"
        style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          zIndex: 9999,
          borderRadius: "50%",
          width: "60px",
          height: "60px",
          padding: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 0 20px rgba(0, 242, 254, 0.4)",
        }}
        title="Toggle HUD Terminal"
      >
        <i className={`fa-solid ${isOpen ? "fa-xmark" : "fa-terminal"}`} style={{ fontSize: "1.4rem" }}></i>
      </button>

      {/* Futuristic Sliding HUD Terminal Drawer */}
      <div
        style={{
          position: "fixed",
          bottom: isOpen ? "6.5rem" : "-100%",
          right: "2rem",
          width: "min(480px, 90vw)",
          height: "360px",
          zIndex: 9998,
          background: "rgba(5, 7, 16, 0.95)",
          backdropFilter: "blur(20px)",
          border: "1px solid var(--border-glass-glow)",
          borderRadius: "16px",
          boxShadow: "0 20px 45px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 242, 254, 0.1)",
          transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Terminal Header */}
        <div
          style={{
            background: "rgba(255,255,255,0.02)",
            borderBottom: "1px solid var(--border-glass)",
            padding: "0.8rem 1.2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div className="d-flex align-items-center gap-2">
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ff5f56" }}></span>
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ffbd2e" }}></span>
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#27c93f" }}></span>
            <span
              style={{
                marginLeft: "10px",
                fontFamily: "Courier, monospace",
                fontSize: "0.8rem",
                color: "var(--text-muted)",
              }}
            >
              hud-terminal-v1.0.0
            </span>
          </div>
          <i className="fa-solid fa-signal" style={{ color: "#00f2fe", fontSize: "0.75rem" }}></i>
        </div>

        {/* Terminal logs */}
        <div
          style={{
            flexGrow: 1,
            padding: "1.2rem",
            overflowY: "auto",
            fontFamily: "Courier New, Courier, monospace",
            fontSize: "0.85rem",
            lineHeight: "1.4",
            textAlign: "left",
          }}
        >
          {history.map((log, idx) => (
            <div
              key={idx}
              style={{
                color:
                  log.type === "system"
                    ? "#00f2fe"
                    : log.type === "command"
                    ? "#fff"
                    : log.type === "error"
                    ? "#ff5858"
                    : "#9ca3af",
                marginBottom: "0.6rem",
                whiteSpace: "pre-wrap",
              }}
            >
              {log.text}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>

        {/* Input Prompter */}
        <div
          style={{
            borderTop: "1px solid var(--border-glass)",
            padding: "0.8rem 1.2rem",
            display: "flex",
            alignItems: "center",
            background: "rgba(0,0,0,0.2)",
          }}
        >
          <span
            style={{
              fontFamily: "Courier New, monospace",
              color: "#00f2fe",
              fontWeight: "bold",
              marginRight: "8px",
              flexShrink: 0,
            }}
          >
            Guest@pavankalyan.v:~#
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleCommand}
            style={{
              flexGrow: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#fff",
              fontFamily: "Courier New, monospace",
              fontSize: "0.85rem",
              padding: 0,
            }}
            placeholder="Type 'help'..."
          />
        </div>
      </div>
    </>
  );
}
