import { useEffect, useState } from 'react';
import type { Project } from './types/project';

function ProjectList() {
  const [projects, setProjects] = useState<Project[]>([]);
  useEffect(() => {
    const fetchProjects = async () => {
      const response = await fetch('https://localhost:5000/api/water/AllProjects');
      const data = await response.json();
      console.log(data);
      setProjects(data);
    };
    fetchProjects();
  }, []);

  return (
    <>
      <h1>Water Projects</h1>
      <br />
      {projects.map((project) => (
        <div id="project-Card" key={project.projectId}>
          <h2>{project.projectName}</h2>
          <p>{project.projectType}</p>
          <p>{project.projectRegionalProgram}</p>
          <p>{project.projectImpact}</p>
          <p>{project.projectPhase}</p>
          <p>{project.projectFunctionalityStatus}</p>
        </div>
      ))}
    </>
  );
}

export default ProjectList;
