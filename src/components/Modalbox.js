import { useEffect, useState } from "react";
import { publicPath } from "../basePath";
import projects from "../projects";
import { dataImage } from "../utilits";

const Modalbox = ({ close, value }) => {
  const [index, setIndex] = useState(value);
  const last = projects.length;

  useEffect(() => {
    dataImage();
  }, [index]);

  const project = projects[index - 1];

  return (
    <div className="resumo_fn_modalbox opened">
      <a
        className="extra_closer"
        href="#"
        onClick={(e) => {
          e.preventDefault();
          close(false);
        }}
        aria-label="Close"
      />
      <div className="box_inner">
        <a
          className="closer"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            close(false);
          }}
          aria-label="Close"
        >
          <span />
        </a>
        <div className="modal_content">
          <div className="modal_in">
            {project && (
              <div>
                <p className="fn__cat">{project.tag}</p>
                <h3 className="fn__title">{project.name}</h3>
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
                <p className="fn__desc">{project.desc}</p>
                <p className="modal_links">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub repository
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
            )}
          </div>

          <div className="fn__nav" data-from="portfolio" data-index={index}>
            <a
              href="#"
              className="prev"
              onClick={(e) => {
                e.preventDefault();
                setIndex(index === 1 ? last : index - 1);
              }}
            >
              <span className="text">Prev</span>
              <span className="arrow_wrapper">
                <span className="arrow"></span>
              </span>
            </a>
            <a
              href="#"
              className="next"
              onClick={(e) => {
                e.preventDefault();
                setIndex(index === last ? 1 : index + 1);
              }}
            >
              <span className="text">Next</span>
              <span className="arrow_wrapper">
                <span className="arrow"></span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modalbox;
