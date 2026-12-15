import { publicPath } from "../basePath";

const Home = () => {
  return (
    <section id="home">
      <div className="container">
        <div className="roww">
          <div className="resumo_fn_main_title">
            <h3 className="subtitle">Introduction</h3>
            <h3 className="title">Systems Engineer</h3>
            <p className="desc">
              I&apos;m a Veteran with the United States Coast Guard with a passion
              for learning and coding.
            </p>
            <img src={publicPath("img/signature.png")} alt="Edward Olstrom signature" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
