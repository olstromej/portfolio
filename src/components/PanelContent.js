import { useEffect } from "react";
import { publicPath } from "../basePath";

const PanelContent = () => {

  useEffect(() => {
    const typedModule = require("typed.js");
    const Typed = typedModule.default || typedModule;
    const typed = new Typed(".animated_title", {
      strings: ["Edward Olstrom", "Systems Engineer", "Software Engineer", "Web Developer"],
      loop: true,
      smartBackspace: false,
      typeSpeed: 40,
      startDelay: 700,
      backDelay: 3e3,
    });
    return () => typed.destroy();
  }, []);

  return (
    <div className="right_in">
      <div className="right_top">
        <div className="border1" />
        <div className="border2" />
        <div className="img_holder">
          <img src={publicPath("img/thumb/square.jpg")} alt="" />
          <div
            className="abs_img"
            data-bg-img={publicPath("img/profile.jpg")}
            role="img"
            aria-label="Portrait of Edward Olstrom"
          />
        </div>
        <div className="title_holder">
          <h5>Hi There! I am</h5>
          <p className="h3">
            <span className="animated_title" />
          </p>
        </div>
      </div>
      <div className="right_bottom">
        <a href="#contact">
          <span className="circle" />
          <span className="text">
            Let's Talk Technology!
          </span>
        </a>
      </div>
    </div>
  );
};

export default PanelContent;
