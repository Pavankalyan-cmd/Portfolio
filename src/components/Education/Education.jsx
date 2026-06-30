import React from "react";
import "./Education.css";

export default function Education() {
  const timelineData = [
    {
      year: "2021 - 2024",
      degree: "Bachelor's Degree (E.E.E)",
      institution: "Anurag Engineering College, Kodad, Telangana",
      icon: "fa-solid fa-graduation-cap",
    },
    {
      year: "2016 - 2021",
      degree: "Diploma Degree (E.E.E)",
      institution: "KITS Engineering College, Khammam, Telangana",
      icon: "fa-solid fa-building-columns",
    },
    {
      year: "2016",
      degree: "High School Degree",
      institution: "Little Flowers High School, Khammam, Telangana",
      icon: "fa-solid fa-school",
    },
  ];

  return (
    <div className="container-fluid mt-5" id="Education">
      <div>
        <h1 className="project-title mx-4" style={{ textAlign: "justify" }}>
          Education History
        </h1>
        <div className="lines2"></div>
      </div>
      <div className="container-fluid mt-5 d-flex justify-content-center">
        <section className="timeline_area section_padding_130 w-100" style={{ maxWidth: "800px" }}>
          <div className="apland-timeline-area">
            {timelineData.map((item, index) => (
              <div key={index} className="single-timeline-area">
                <div className="timeline-date">
                  <p>{item.year}</p>
                </div>
                <div className="single-timeline-content">
                  <div className="timeline-icon">
                    <i className={item.icon}></i>
                  </div>
                  <div className="timeline-text">
                    <h6>{item.degree}</h6>
                    <p>{item.institution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
