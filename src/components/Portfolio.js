import { publicPath } from "../basePath";
import projects from "../projects";

const ProjectMedia = ({ project }) => {
  if (project.image) {
    return (
      <img
        src={publicPath(project.image)}
        alt={`${project.name} screenshot`}
        width="1400"
        height="788"
      />
    );
  }

  return (
    <span className="project_card_fallback">
      <span className="project_card_fallback_kicker">{project.tag}</span>
      <span>{project.name}</span>
    </span>
  );
};

const Portfolio = () => {
  return (
    <section id="portfolio">
      <div className="container">
        <div className="roww">
          <div className="resumo_fn_main_title">
            <p className="subtitle">Projects</p>
            <h2 className="title">Selected work</h2>
            <p className="desc">
              Public repositories from a software engineering immersive, plus
              two Python utilities.
            </p>
          </div>
          <div className="project_list">
            {projects.map((project) => (
              <article className="project_card" key={project.repo}>
                <a
                  className="project_card_media"
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} on GitHub`}
                >
                  <ProjectMedia project={project} />
                </a>
                <div className="project_card_body">
                  <p className="project_card_tag">{project.tag}</p>
                  <h3>
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.name}
                    </a>
                  </h3>
                  <p className="project_copy">{project.desc}</p>
                  <p className="card_links">
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live demo
                      </a>
                    )}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
