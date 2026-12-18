import { publicPath } from "../basePath";

const PanelContent = () => {
  return (
    <div className="right_in">
      <div className="right_top">
        <div className="border1" />
        <div className="border2" />
        <div className="img_holder portrait_holder">
          <img
            src={publicPath("img/profile.jpg")}
            alt="Portrait of Edward Olstrom"
            width="400"
            height="400"
          />
        </div>
        <div className="title_holder">
          <p className="identity_name">Edward Olstrom</p>
          <p className="identity_role">L3 Systems Engineer</p>
          <p className="identity_org">Fidelity Investments</p>
        </div>
      </div>
      <div className="right_bottom">
        <a href="#contact">
          <span className="circle" />
          <span className="text">Get in touch</span>
        </a>
      </div>
    </div>
  );
};

export default PanelContent;
