import React from 'react';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack online store with cart, checkout, and payment integration.',
    tech: ['React', 'Node.js', 'MongoDB'],
    link: '#',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A collaborative task tracker with real-time updates and team boards.',
    tech: ['React', 'Firebase', 'Tailwind CSS'],
    link: '#',
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'A responsive dashboard that pulls live weather data by location.',
    tech: ['JavaScript', 'REST API', 'Chart.js'],
    link: '#',
  },
];

function Project() {
  return (
    <section className="project-page">
      <h1>Projects</h1>
      <p className="project-intro">
        A selection of things I've built. Each one below includes the tools
        used and a link to learn more.
      </p>

      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <ul className="project-tech">
              {project.tech.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a href={project.link} className="project-link">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Project;