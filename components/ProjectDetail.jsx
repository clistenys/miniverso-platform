import {ActionLink,contact} from './Brand';

export default function ProjectDetail({project,children}) {
  return <main>
    <section className="hero case-hero">
      <img src={project.image} alt={project.alt} fetchPriority="high" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-tag">{project.category}</div>
        <h1>{project.title}</h1>
        <p className="hero-sub">{project.summary}</p>
      </div>
    </section>
    <section className="sec"><div className="container sec-grid">
      <div className="sec-label">O projeto</div>
      <div className="sec-body">{project.heading && <h2>{project.heading}</h2>}
        <p style={{whiteSpace:"pre-line"}}>{project.description}</p>
        <ActionLink className="case-contact" href={contact.whatsapp}>Conversar com a Miniverso</ActionLink>
      </div>
    </div></section>
    {children}
  </main>;
}
