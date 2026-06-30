import React from "react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Backend & Core",
      skills: [
        { name: "FastAPI", icon: "fa-solid fa-bolt" },
        { name: "Python (asyncio)", icon: "fa-brands fa-python" },
        { name: "REST API Design", icon: "fa-solid fa-server" },
        { name: "Pydantic Settings", icon: "fa-solid fa-circle-check" },
        { name: "Uvicorn & Gunicorn", icon: "fa-solid fa-gears" },
      ],
    },
    {
      title: "Frontend & Design",
      skills: [
        { name: "React (18/19)", icon: "fa-brands fa-react" },
        { name: "JavaScript (ES6+)", icon: "fa-brands fa-js" },
        { name: "Material-UI (MUI)", icon: "fa-solid fa-shapes" },
        { name: "Tailwind CSS", icon: "fa-solid fa-wand-magic-sparkles" },
        { name: "Vite / Axios", icon: "fa-solid fa-rocket" },
      ],
    },
    {
      title: "AI / LLM & Cloud",
      skills: [
        { name: "Azure OpenAI (GPT-4o)", icon: "fa-solid fa-brain" },
        { name: "Google Gemini (2.5)", icon: "fa-solid fa-microchip" },
        { name: "Structured LLM Outputs", icon: "fa-solid fa-database" },
        { name: "Microsoft Entra / MSAL", icon: "fa-solid fa-key" },
        { name: "Microsoft Graph & SharePoint", icon: "fa-solid fa-network-wired" },
      ],
    },
    {
      title: "DevOps & Storage",
      skills: [
        { name: "Docker & Compose", icon: "fa-brands fa-docker" },
        { name: "Nginx Proxy", icon: "fa-solid fa-circle-nodes" },
        { name: "Azure Cosmos DB", icon: "fa-solid fa-cubes" },
        { name: "Azure Blob & SAS Tokens", icon: "fa-solid fa-cloud" },
        { name: "Git Version Control", icon: "fa-brands fa-git-alt" },
      ],
    },
  ];

  return (
    <div className="container-fluid mt-5" id="Skills">
      <div>
        <h1 className="project-title mx-4" style={{ textAlign: "end" }}>
          Technical Skills
        </h1>
        <div className="lines2"></div>
      </div>
      
      <div className="skills-container mt-5">
        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skills-category">
              <h3>{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="skill-item">
                    <span className="skill-icon">
                      <i className={skill.icon}></i>
                    </span>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
