const Contact = () => {
  return (
    <section id="contact">
      <div className="container">
        <div className="roww resumo_fn_contact">
          <div className="resumo_fn_main_title">
            <h3 className="subtitle">Contact</h3>
            <h3 className="title">Get In Touch</h3>
            <p className="desc">
              If you want to reach out to discuss my projects or say hello,
              email me or connect on LinkedIn.
            </p>
          </div>
          <div className="contact_links">
            <a href="mailto:eddieolstrom1@gmail.com">eddieolstrom1@gmail.com</a>
            <a
              href="https://www.linkedin.com/in/edward-olstrom"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/edward-olstrom
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
