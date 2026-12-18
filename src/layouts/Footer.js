const Footer = () => {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer id="footer">
      <div className="footer_top">
        <a href="#" onClick={() => scrollTop()} className="resumo_fn_totop" aria-label="Back to top">
          <span />
        </a>
      </div>
      <div className="footer_content">
        <div className="container">
          <p>Edward Olstrom · L3 Systems Engineer</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
