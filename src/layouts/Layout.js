import Head from "next/head";
import { Fragment, useEffect, useState } from "react";
import PanelContent from "../components/PanelContent";
import { site } from "../site";
import { aTagClick, sticky } from "../utilits";
import Footer from "./Footer";
import Nav from "./Nav";
import Triggger from "./Triggger";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "L3 Systems Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Fidelity Investments",
  },
  url: site.url,
  email: site.email,
  image: `${site.url}/img/profile.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Durham",
    addressRegion: "NC",
    addressCountry: "US",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Saint Leo University" },
    {
      "@type": "CollegeOrUniversity",
      name: "American Public University System",
    },
    { "@type": "EducationalOrganization", name: "General Assembly" },
  ],
  sameAs: [site.linkedin, site.github],
  description: site.description,
};

const Layout = ({ children }) => {
  const [trigger, setTrigger] = useState(false);
  useEffect(() => {
    aTagClick();
    window.addEventListener("scroll", sticky);
    return () => window.removeEventListener("scroll", sticky);
  }, []);
  const triggerMenu = () => {
    setTrigger(!trigger);
    document.querySelector(".resumo_fn_wrapper").classList.toggle("nav-opened");
  };
  return (
    <Fragment>
      <Head>
        <title>{site.title}</title>
        <meta name="description" content={site.description} />
        <meta name="author" content={site.name} />
        <meta name="theme-color" content="#1d1b19" />
        <link rel="canonical" href={`${site.url}/`} />
        <meta property="og:title" content={site.title} />
        <meta property="og:description" content={site.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site.url}/`} />
        <meta property="og:image" content={site.image} />
        <meta property="og:image:secure_url" content={site.image} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Edward Olstrom, L3 Systems Engineer"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content={site.name} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={site.title} />
        <meta name="twitter:description" content={site.description} />
        <meta name="twitter:image" content={site.image} />
        <meta
          name="twitter:image:alt"
          content="Edward Olstrom, L3 Systems Engineer"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <div className="resumo_fn_wrapper">
        <div className="resumo_fn_content">
          <div className="resumo_fn_left">
            <div className="resumo_fn_page">{children}</div>
            <Footer />
          </div>
          <div className="resumo_fn_right">
            <Triggger open={() => triggerMenu()} />
            <PanelContent />
          </div>
        </div>
        <Nav close={() => triggerMenu()} trigger={trigger} />
      </div>
    </Fragment>
  );
};

export default Layout;
