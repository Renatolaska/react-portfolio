import ProjectCard from "./ProjectCard";

function Projects() {
  const projects = [
    {
      title: "Task Tracker API",
      description: "REST API for managing tasks.",
      tech: "Node.js, Express"
    },
    {
      title: "JWT Authentication Lab",
      description: "Secure login system using JWT.",
      tech: "Node.js, Express, JWT"
    },
    {
      title: "Portfolio Website",
      description: "React portfolio built with Vite.",
      tech: "React, JavaScript"
    }
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>

      {projects.map((project, index) => (
        <ProjectCard
          key={index}
          title={project.title}
          description={project.description}
          tech={project.tech}
        />
      ))}
    </section>
  );
}

export default Projects;