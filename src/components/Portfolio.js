import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { publicPath } from "../basePath";
import projects from "../projects";
import { portfolioSliderProps } from "../sliderProps";
import Modalbox from "./Modalbox";

const ProjectThumb = ({ project, href }) => (
  <a
    className="project_thumb"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
  >
    {project.image ? (
      <img src={publicPath(project.image)} alt={`${project.name} screenshot`} />
    ) : (
      <span className="project_thumb_mark">{project.name}</span>
    )}
    <span className="project_thumb_name">{project.name}</span>
  </a>
);

const Portfolio = () => {
  const [modal, setModal] = useState(false);
  const [modalValue, setModalValue] = useState(null);
  const demos = projects.filter((project) => project.demo);

  return (
    <section id="portfolio">
      {modal && <Modalbox close={setModal} value={modalValue} />}
      <div className="container">
        <div className="roww">
          <div className="resumo_fn_main_title">
            <h3 className="subtitle">Portfolio</h3>
            <h3 className="title">Featured Projects</h3>
            <h3 className="subtitle">GitHub</h3>
            <div className="project_thumbs">
              {projects.map((project) => (
                <ProjectThumb
                  key={project.repo}
                  project={project}
                  href={project.repo}
                />
              ))}
            </div>
            <h3 className="subtitle">Live demos</h3>
            <div className="project_thumbs">
              {demos.map((project) => (
                <ProjectThumb
                  key={project.demo}
                  project={project}
                  href={project.demo}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="container noright">
        <div className="roww">
          <div className="portfolio_slider_head">
            <div className="my__nav">
              <a href="#" className="prev" aria-label="Previous project">
                <span />
              </a>
              <a href="#" className="next" aria-label="Next project">
                <span />
              </a>
            </div>
          </div>
          <Swiper {...portfolioSliderProps} className="owl-carousel modal_items">
            {projects.map((project, index) => (
              <SwiperSlide
                className="item modal_item"
                key={project.repo}
                onClick={() => {
                  setModal(true);
                  setModalValue(index + 1);
                }}
              >
                <div className="img_holder">
                  {project.image ? (
                    <>
                      <img
                        src={publicPath("img/thumb/square.jpg")}
                        alt={`${project.name} screenshot`}
                      />
                      <div
                        className="abs_img"
                        data-bg-img={publicPath(project.image)}
                      />
                    </>
                  ) : (
                    <>
                      <img src={publicPath("img/thumb/square.jpg")} alt="" />
                      <div className="abs_img project_placeholder">
                        {project.name}
                      </div>
                    </>
                  )}
                </div>
                <div className="title_holder">
                  <p>{project.tag}</p>
                  <h3>
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.name}
                    </a>
                  </h3>
                  <p className="card_links">
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      GitHub repository
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Live demo
                      </a>
                    )}
                  </p>
                </div>
                <div className="fn__hidden">
                  <p className="fn__cat">{project.tag}</p>
                  <h3 className="fn__title">{project.name}</h3>
                  <p className="fn__desc">{project.desc}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
