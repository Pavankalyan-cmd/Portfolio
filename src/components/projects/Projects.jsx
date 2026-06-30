import React from "react";

const Projects = () => {
  const images = [
    {
      src: "https://i.postimg.cc/mkztL4Vg/landingpage.png",
      title: "ExpenseWise",
      tools: [
        "React.js",
        "MongoDB Atlas",
        "Material-UI",
        "Recharts",
        "Clerk",
        "Django",
        "REST API",
      ],
      githubUrl: "https://github.com/Pavankalyan-cmd/Expensewise",
      driveUrl: "https://drive.google.com/drive/folders/197IYkwUhWqEz82qzVSqGI2Qhb0Lrv7UH?usp=sharing",
      description:
        "ExpenseWise is a personal finance management web application. Built with React and Material-UI, it features secure authentication via Clerk, intuitive expense/income tracking, and interactive visualizations using Recharts. Supported by a Django backend and MongoDB Atlas, users can export transaction logs as CSV/Excel files.",
    },
    {
      src: "https://i.postimg.cc/Y05jjPyf/Landing-page.png",
      title: "Todooo",
      tools: [
        "React.js",
        "MongoDB",
        "Express.js",
        "Node.js",
        "Formik",
        "Axios",
        "Toastify",
      ],
      githubUrl: "https://github.com/Pavankalyan-cmd/Todooo",
      driveUrl: "https://drive.google.com/drive/folders/1c-6zybjwzQ6jKFN2zSw7N-K5fhwMJauT?usp=sharing",
      description:
        "A responsive task management application. Streamlines task organization and enhances user engagement through real-time notifications, cookie-based session management, and edit features. Built on the MERN stack with seamless client-side Formik validation and Axios integration.",
    },
    {
      src: "https://i.postimg.cc/hjGXYTdx/pixella.jpg",
      title: "Pixella",
      tools: [
        "Streamlit",
        "Python",
        "Google Gemini AI",
        "HTML5",
        "CSS3",
      ],
      githubUrl: "https://github.com/Pavankalyan-cmd/Pixella",
      driveUrl: "https://drive.google.com/drive/folders/1pJb_tpR7vLBXPUeDb8KykGw-9II4ola2?usp=sharing",
      description:
        "An AI-powered image description tool. Built using Streamlit and Google's Generative AI (Gemini) model, Pixella allows users to upload images (JPG, PNG) and enter prompts to generate concise, context-aware image summaries and accessibility alt-text.",
    },
    {
      src: "https://i.postimg.cc/8CNJhqkZ/gamepage-Copy.png",
      title: "TIC-TAC-TOE",
      tools: ["React.js", "JavaScript", "CSS3", "HTML5"],
      githubUrl: "https://github.com/Pavankalyan-cmd/TIC-TAC-TOE-React",
      driveUrl: "https://drive.google.com/drive/folders/1FNdqTnmxew1XSyMxZ86pcJMrKkOACM-2?usp=sharing",
      description:
        "A classic Tic-Tac-Toe game created to master React fundamentals. Features real-time gameplay, active state management, player name customization, and a comprehensive move log that keeps track of the history and highlights the outcome.",
    },
    {
      src: "https://i.postimg.cc/xTNzYvF3/CineZone.jpg",
      title: "CineZone",
      tools: ["HTML5", "CSS3", "JavaScript"],
      githubUrl: "https://github.com/Pavankalyan-cmd/CineZone",
      driveUrl: "https://drive.google.com/drive/folders/1MlEjn33uLZzR_7Pxq99CE0PL5dt21JFa?usp=sharing",
      description:
        "An interactive movie search engine utilizing external movie database APIs. Features dynamic results filtering, instant queries, and a custom, mobile-friendly interface crafted in vanilla HTML, CSS, and ES6 JavaScript.",
    },
  ];

  return (
    <div className="container-fluid project" id="project">
      <div>
        <h1 className="project-title mx-4">Personal Projects</h1>
        <div className="lines"></div>
      </div>
      
      <div className="project-grid">
        {images.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-card-image">
              <img src={project.src} alt={project.title} loading="lazy" />
            </div>
            
            <div className="project-card-body">
              <h3>{project.title}</h3>
              
              <div className="project-card-tags">
                {project.tools.map((tool, idx) => (
                  <span key={idx} className="project-card-tag">
                    {tool}
                  </span>
                ))}
              </div>
              
              <p className="project-card-text">{project.description}</p>
              
              <div className="project-card-links">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn-github"
                >
                  <i className="fa-brands fa-github"></i> GitHub
                </a>
                <a
                  href={project.driveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn-drive"
                >
                  <i className="fa-brands fa-google-drive"></i> Screenshots
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
