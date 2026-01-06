import { Github, ExternalLink } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import project1Image from "../assets/project1.png";
import project2Image from "../assets/project2.png";
import project3Image from "../assets/project3.png";
import project4Image from "../assets/project4.png";
import project5Image from "../assets/project5.png";
import project6Image from "../assets/project6.png";
import "./Projects.css";
import { useState } from "react";

const Projects = () => {
  console.log("Projects component is rendering");
  const [headerRef, headerVisible] = useScrollAnimation();
  const [gridRef, gridVisible] = useScrollAnimation();
  const [showAllProjects, setShowAllProjects] = useState(false);

  const featuredProjects = [
    {
      id: 1,
      title: "Resume Builder",
      description:
        "A full-stack resume builder with real-time preview, PDF export, and user authentication. Includes editable sections for experience, skills, and education. Responsive UI built using MongoDB, Express.js, React, and Node.js",
      image: project1Image,
      tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'HTML/CSS', 'JavaScript'],
      github: "https://github.com/varshanaradasu/ResumeBuilder",
      demo: "https://resumebuilder4042.vercel.app/",
    },
    {
      id: 2,
      title: "Smart College Notice Board Communication Portal",
      description: "Developed a centralized campus communication portal enabling admins, faculty, and students to share and receive notices in real time. Implemented role-based dashboards, scheduled notices, live updates using Socket.io, and a searchable notice archive.",
      image: project5Image,
      tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'HTML/CSS', 'JavaScript'],
      github: "#",
      demo: "https://scnbcp-frontend.onrender.com/",
    },
    {
      id: 3,
      title: " Blogging & Content Publishing Platform",
      description: "A blogging platform where users can write, edit, and publish articles with image support. Includes JWT authentication, role-based access, rich text editor, and user dashboards. Features post analytics and optimized CRUD operations for smooth performance.",
      image: project6Image,
      tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'HTML/CSS', 'JavaScript'],
      github: "#",
      demo: "https://blogging-and-content-publishing-client.onrender.com/",
    },
    {
      id: 4,
      title: "Project Allocation System",
      description: "A system that auto-assigns projects to employees based on skill ratings. Includes admin dashboard, employee portal, and real-time allocation tracking. Built using Flask, MySQL, HTML, CSS, and JavaScript.",
      image: project3Image,
      tags: ["Python-Flask", "MySQL", "HTML/CSS", "JavaScript"],
      github: "https://github.com/varshanaradasu/Project-Allocation-System",
      demo: "#",
    },
    {
      id: 5,
      title: " MediConnect",
      description: "A hospital management system with modules for patients, doctors, appointments, and records. Includes secure authentication and a clean, responsive interface. Built using Flask, SQLite, HTML, CSS, and JavaScript.",
      image: project4Image,
      tags: ["Python-Flask", "MySQL", "HTML/CSS", "JavaScript"],
      github: "https://github.com/varshanaradasu/MediConnect",
      demo: "#",
    },
    {
      id: 6,
      title: "Recipe Finder",
      description: "A responsive web app that fetches real-time recipes based on ingredients or dish names. Displays ingredients, steps, and images for easy cooking guidance. Built using HTML, CSS, and JavaScript.",
      image: project2Image,
      tags: ["HTML/CSS", "JavaScript", "APIs"],
      github: "https://varshanaradasu.github.io/Recipe-Finder/",
      demo: "https://varshanaradasu.github.io/Recipe-Finder/",
    },

  ];

  const allProjects = [
    ...featuredProjects,
    {
      id: 3,
      title: "Stop Watch",
      description:
        "A precise stopwatch application built with React. Features include start, pause, resume, and reset functionality. The clean and minimal design makes it easy to track time with millisecond accuracy.",
      image: project4Image,
      tags: ["React", "JavaScript", "HTML/CSS"],
      demo: "https://dynamic-fudge-8ec555.netlify.app/",
    },
    {
      id: 4,
      title: "To Do List",
      description:
        "A simple and intuitive task management application built with React. Create, edit, and delete tasks with a clean and responsive interface. Helps you stay organized and manage your daily activities efficiently.",
      image: project3Image,
      tags: ["React", "Local Storage", "HTML/CSS", "JavaScript"],
      demo: "https://graceful-gumption-b10540.netlify.app/",
    },
    {
      id: 5,
      title: "Digital Clock",
      description:
        "A sleek digital clock application built with React. Displays the current time with a clean, modern interface. Features include 12/24 hour format toggle and a smooth animation for the time display.",
      image: project5Image,
      tags: ["React", "JavaScript", "HTML/CSS"],
      demo: "https://preeminent-tanuki-a8296c.netlify.app/",
    },
  ];

  const toggleAllProjects = () => {
    setShowAllProjects(!showAllProjects);
  };

  const renderProjectCard = (project, index) => (
    <div
      key={project.id}
      className="project-card"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="project-number">0{project.id}</div>
      <div className="project-image">
        <img src={project.image} alt={project.title} />
        <div className="project-overlay">
          <div className="project-links">
            {project.github && (
              <a
                href={project.github}
                className="project-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={20} />
                <span>Code</span>
              </a>
            )}
            <a
              href={project.demo}
              className="project-link demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={20} />
              <span>Live Demo</span>
            </a>
          </div>
        </div>
      </div>
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag, i) => (
            <span key={i} className="project-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <div
          ref={headerRef}
          className={`section-header scroll-animate ${headerVisible ? "visible" : ""
            }`}
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Showcasing my best work.
          </p>
        </div>

        <div
          ref={gridRef}
          className={`projects-grid scroll-animate ${gridVisible ? "visible" : ""
            }`}
        >
          {(showAllProjects ? allProjects : featuredProjects).map(
            (project, index) => renderProjectCard(project, index)
          )}
        </div>

        {!showAllProjects && (
          <div className="view-all-container">
            {/* <button
              className="view-all-btn"
              onClick={toggleAllProjects}
              style={{
                padding: "12px 30px",
                fontSize: "1rem",
                fontWeight: "600",
                color: "var(--text-white)",
                backgroundColor: "transparent",
                border: "2px solid var(--accent-cyan)",
                borderRadius: "50px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                ":hover": {
                  backgroundColor: "rgba(0, 217, 255, 0.1)",
                  transform: "translateY(-3px)",
                  boxShadow: "0 10px 20px rgba(0, 217, 255, 0.2)",
                },
              }}
            >
              View All Projects
            </button> */}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
