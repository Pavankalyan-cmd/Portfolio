// Dynamic Markdown Parser for single source of truth portfolio data
export function parseMarkdown(mdText) {
  const result = {
    name: "",
    title: "",
    location: "",
    contact: {
      phone: "",
      email: "",
      linkedin: "",
      github: ""
    },
    summary: "",
    skills: {}, // { categoryName: [skill1, skill2, ...] }
    experience: [], // [ { company: "", role: "", timeline: "", location: "", projects: [] } ]
    education: [], // [ { degree: "", institution: "", timeline: "" } ]
    learning: [] // [ item1, item2, ... ]
  };

  if (!mdText) return result;

  const lines = mdText.split(/\r?\n/);
  let currentSection = "";
  let currentCompany = null;
  let currentProject = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // H1 Header (Name)
    if (line.startsWith("# ")) {
      result.name = line.substring(2).trim();
      continue;
    }

    // Section Divider
    if (line.startsWith("## ")) {
      currentSection = line.substring(3).trim().toLowerCase();
      continue;
    }

    // Company Header
    if (line.startsWith("### ")) {
      const companyHeader = line.substring(4).trim(); // Slickbit Technologies — Software Developer
      const parts = companyHeader.split("—");
      const company = parts[0]?.trim() || "";
      const role = parts[1]?.trim() || "";
      currentCompany = {
        company,
        role,
        timeline: "",
        location: "",
        projects: []
      };
      result.experience.push(currentCompany);
      currentProject = null; // Reset project context
      continue;
    }

    // Parse Sections
    if (currentSection === "professional summary" || currentSection === "summary") {
      if (line !== "---") {
        result.summary = (result.summary + " " + line).trim();
      }
      continue;
    }

    // Technical Skills
    if (currentSection === "technical skills" || currentSection === "skills") {
      if (line.startsWith("- ")) {
        const content = line.substring(2).trim();
        const boldMatch = content.match(/^\*\*(.*?):\*\*(.*)$/);
        if (boldMatch) {
          const category = boldMatch[1].trim();
          const list = boldMatch[2].split(",").map(s => s.trim());
          result.skills[category] = list;
        }
      }
      continue;
    }

    // Professional Experience
    if (currentSection === "professional experience" || currentSection === "experience") {
      // Timeline & Location line: *Hyderabad, India · Jun 2025 – Present*
      if (line.startsWith("*") && line.endsWith("*") && currentCompany && !currentCompany.timeline) {
        const text = line.replace(/\*/g, "").trim();
        const parts = text.split("·");
        currentCompany.location = parts[0]?.trim() || "";
        currentCompany.timeline = parts[1]?.trim() || "";
        continue;
      }

      // Nested project title: **cGMP Shot — Regulatory Compliance Intelligence Platform**
      if (line.startsWith("**") && line.endsWith("**") && currentCompany) {
        const projName = line.replace(/\*\*/g, "").trim();
        currentProject = {
          name: projName,
          tech: "",
          bullets: []
        };
        currentCompany.projects.push(currentProject);
        continue;
      }

      // Project tech list: *React · FastAPI · Azure Cosmos DB...*
      if (line.startsWith("*") && line.endsWith("*") && currentProject && !currentProject.tech) {
        currentProject.tech = line.replace(/\*/g, "").trim();
        continue;
      }

      // Project bullet point
      if (line.startsWith("- ") && currentProject) {
        currentProject.bullets.push(line.substring(2).trim());
        continue;
      }
      continue;
    }

    // Education
    if (currentSection === "education") {
      // Degree e.g., **B.Tech, Electrical Engineering** — Anurag Engineering College...
      if (line.startsWith("**")) {
        const text = line.trim();
        const parts = text.split("—");
        const degree = parts[0]?.replace(/\*\*/g, "").trim() || "";
        const institution = parts[1]?.trim() || "";
        const eduItem = {
          degree,
          institution,
          timeline: ""
        };
        result.education.push(eduItem);
        continue;
      }
      // Timeline e.g., *Sep 2021 – Apr 2024*
      if (line.startsWith("*") && line.endsWith("*") && result.education.length > 0) {
        result.education[result.education.length - 1].timeline = line.replace(/\*/g, "").trim();
        continue;
      }
      continue;
    }

    // Continuous Learning
    if (currentSection === "continuous learning") {
      if (line.startsWith("- ")) {
        result.learning.push(line.substring(2).trim());
      }
      continue;
    }

    // Contact Information (H1/Header area details)
    if (line.includes("@") && line.includes("·") && !currentSection) {
      const parts = line.split("·").map(p => p.trim());
      
      const phoneParts = parts.find(p => p.includes("+") || p.match(/^\d[\d\s-]{8,}$/));
      if (phoneParts) result.contact.phone = phoneParts;
      
      const emailParts = parts.find(p => p.includes("@") && !p.includes("["));
      if (emailParts) result.contact.email = emailParts;

      const liPart = parts.find(p => p.includes("LinkedIn"));
      if (liPart) {
        const match = liPart.match(/\[(.*?)\]\((.*?)\)/);
        if (match) result.contact.linkedin = match[2];
      }

      const ghPart = parts.find(p => p.includes("GitHub"));
      if (ghPart) {
        const match = ghPart.match(/\[(.*?)\]\((.*?)\)/);
        if (match) result.contact.github = match[2];
      }
      continue;
    }

    // Subtitle & Title info (e.g. **Software Developer** | Hyderabad, India)
    if (line.includes("|") && !currentSection) {
      const parts = line.split("|").map(p => p.trim());
      result.title = parts[0]?.replace(/\*\*/g, "").trim() || "";
      result.location = parts[1]?.trim() || "";
    }
  }

  return result;
}
