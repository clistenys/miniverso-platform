import { Arrow } from "./Brand";

export function ProjectCards({projects,listing=false}) {
  return projects.map((project,index)=><ProjectCard key={project.id} project={project} number={index+1} listing={listing}/>);
}

function ProjectCard({ project, number, listing }) {
  return (
    <a
      className={"pcard" + (listing ? " wide" : "")}
      href={project.url}
      
    >
      <div className="pcard-media">
        <img src={project.image} alt={project.alt} loading="lazy" />
      </div>
      <div className="pcard-overlay" />
      <div className="pcard-content">
        <div className="pcard-num">/{String(number).padStart(2,"0")}</div>
        <div className="pcard-title">{project.title}</div>
        <div className="pcard-tag">{project.category}</div>
        <span className="pcard-cta">
          Ver projeto{" "}
          <span className="arr">
            <Arrow />
          </span>
        </span>
      </div>
    </a>
  );
}
