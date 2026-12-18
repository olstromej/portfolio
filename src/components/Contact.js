import { site } from "../site";

const Contact = () => {
  return (
    <section id="contact">
      <div className="container">
        <div className="roww resumo_fn_contact">
          <div className="resumo_fn_main_title">
            <p className="subtitle">Contact</p>
            <h2 className="title">Get in touch</h2>
            <p className="desc">
              Email or LinkedIn is the direct route. Public code is on GitHub.
            </p>
          </div>
          <div className="contact_links">
            <a href={`mailto:${site.email}`}>
              <span className="contact_label">Email</span>
              <span className="contact_value">{site.email}</span>
            </a>
            <a href={site.linkedin} target="_blank" rel="me noopener noreferrer">
              <span className="contact_label">LinkedIn</span>
              <span className="contact_value">linkedin.com/in/edward-olstrom</span>
            </a>
            <a href={site.github} target="_blank" rel="me noopener noreferrer">
              <span className="contact_label">GitHub</span>
              <span className="contact_value">github.com/olstromej</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
