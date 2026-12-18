import { useState } from "react";
import { site } from "../site";

const coastGuardPoints = [
  "Coached and mentored 150+ active-duty members on operations, training, and data entry, contributing to a 50% increase in team safety.",
  "Managed vessel reporting for 1,000+ hours of operations, maintenance, and crew readiness, with a 100% OKR evaluation.",
  "Led $750K in on-site maintenance projects that kept operations safe for a crew of 100+.",
  "Responded to search-and-rescue cases, provided emergency trauma care to wounded civilians, and enforced federal law on non-compliant vessels.",
  "Kept qualifications current for 60 people twice a year, and ran 4 technical onboarding programs that certified 30+ members.",
  "Coordinated 500+ hours of scheduled maintenance and inspections, with a 98% federal leadership rate.",
  "Led emergency-response drills that improved search-and-rescue response time by 75%.",
];

const skillGroups = [
  {
    label: "Systems",
    items: [
      "Shell & Python scripting",
      "Production incident response",
      "Integration testing",
      "Troubleshooting",
    ],
  },
  {
    label: "Development",
    items: [
      "JavaScript",
      "Python",
      "React",
      "Node.js",
      "Express",
      "Django",
      "SQL",
      "PostgreSQL",
      "MongoDB",
      "REST APIs",
      "Git & GitHub",
      "GitHub Copilot & AI-assisted development",
    ],
  },
];

const About = () => {
  const [toggleList, setToggleList] = useState("tab1");
  const activeList = (value) => (value === toggleList ? "active" : "");
  const openTab = (event, value) => {
    event.preventDefault();
    setToggleList(value);
  };

  return (
    <section id="about">
      <div className="container">
        <div className="roww">
          <div className="resumo_fn_main_title">
            <p className="subtitle">About</p>
            <h2 className="title">Background</h2>
            <p className="desc">
              Boatswain&apos;s Mate in the U.S. Coast Guard from 2015 to 2022,
              responsible for crews, vessel maintenance, training, and
              search-and-rescue. After General Assembly&apos;s software
              engineering immersive in New York City, I joined Fidelity
              Investments as an L3 systems engineer. I use GitHub Copilot and
              AI-assisted development workflows when writing and reviewing
              scripts. I also hold an MBA and an MS in Cybersecurity from
              Saint Leo University.
            </p>
          </div>
          <div className="resumo_fn_about_info">
            <div className="about_left">
              <table>
                <tbody>
                  <tr>
                    <th>Name</th>
                    <th>Edward Olstrom</th>
                  </tr>
                  <tr>
                    <th>Location</th>
                    <th>{site.location}</th>
                  </tr>
                  <tr>
                    <th>Email</th>
                    <th>
                      <a href={`mailto:${site.email}`}>{site.email}</a>
                    </th>
                  </tr>
                  <tr>
                    <th>LinkedIn</th>
                    <th>
                      <a
                        href={site.linkedin}
                        target="_blank"
                        rel="me noopener noreferrer"
                      >
                        edward-olstrom
                      </a>
                    </th>
                  </tr>
                  <tr>
                    <th>GitHub</th>
                    <th>
                      <a
                        href={site.github}
                        target="_blank"
                        rel="me noopener noreferrer"
                      >
                        olstromej
                      </a>
                    </th>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="resumo_fn_tabs">
            <div className="tab_header">
              <ul role="tablist">
                <li className={activeList("tab1")} role="presentation">
                  <a
                    href="#about"
                    role="tab"
                    aria-selected={toggleList === "tab1"}
                    onClick={(event) => openTab(event, "tab1")}
                  >
                    Experience
                  </a>
                </li>
                <li className={activeList("tab2")} role="presentation">
                  <a
                    href="#about"
                    role="tab"
                    aria-selected={toggleList === "tab2"}
                    onClick={(event) => openTab(event, "tab2")}
                  >
                    Education
                  </a>
                </li>
                <li className={activeList("tab3")} role="presentation">
                  <a
                    href="#about"
                    role="tab"
                    aria-selected={toggleList === "tab3"}
                    onClick={(event) => openTab(event, "tab3")}
                  >
                    Skills
                  </a>
                </li>
              </ul>
            </div>
            <div className="tab_content">
              <div
                id="tab1"
                role="tabpanel"
                className={`tab_item ${activeList("tab1")}`}
              >
                <div className="resumo_fn_boxed_list">
                  <ul>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>Fidelity Investments</h5>
                          <span>June 2023 – Present</span>
                        </div>
                        <h3>L3 Systems Engineer</h3>
                        <ul className="experience_points">
                          <li>
                            Support high-reliability financial and enterprise
                            messaging and file-transfer infrastructure.
                          </li>
                          <li>
                            Use scripts to support file and queue-based transfers,
                            message routing, and integration.
                          </li>
                          <li>
                            Take part in cross-team and client integration
                            testing.
                          </li>
                          <li>Cover 24/7 production incident response.</li>
                        </ul>
                      </div>
                    </li>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>General Assembly — New York City</h5>
                          <span>November 2022 – February 2023</span>
                        </div>
                        <h3>Software Engineering Immersive</h3>
                        <p className="role_summary">
                          Three-month, 420-hour, in-person program. Front-end
                          and back-end work in HTML, CSS, Sass, JavaScript,
                          jQuery, React, Node.js, Express, Python, Django,
                          PostgreSQL, and MongoDB.
                        </p>
                      </div>
                    </li>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>United States Coast Guard</h5>
                          <span>2015 – 2022</span>
                        </div>
                        <h3>Boatswain&apos;s Mate (Rescue &amp; Survival Systems)</h3>
                        <ul className="experience_points">
                          {coastGuardPoints.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div
                id="tab2"
                role="tabpanel"
                className={`tab_item ${activeList("tab2")}`}
              >
                <div className="resumo_fn_boxed_list">
                  <ul>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>Saint Leo University</h5>
                        </div>
                        <h3>MBA</h3>
                        <p className="role_summary">
                          Master of Business Administration.
                        </p>
                      </div>
                    </li>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>Saint Leo University</h5>
                        </div>
                        <h3>MS in Cybersecurity</h3>
                        <p className="role_summary">
                          Master of Science in Cybersecurity.
                        </p>
                      </div>
                    </li>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>American Public University System</h5>
                          <span>2021 – 2022</span>
                        </div>
                        <h3>B.S. in Information Technology</h3>
                        <p className="role_summary">
                          3.96 GPA, Dean&apos;s List, and honors.
                        </p>
                      </div>
                    </li>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>Saint Leo University</h5>
                          <span>2017 – 2018</span>
                        </div>
                        <h3>B.S. in Criminal Justice</h3>
                        <p className="role_summary">
                          Concentration in Homeland Security. 3.75 GPA.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div
                id="tab3"
                role="tabpanel"
                className={`tab_item ${activeList("tab3")}`}
              >
                {skillGroups.map((group) => (
                  <div className="skill_group" key={group.label}>
                    <h3>{group.label}</h3>
                    <ul className="skill_chips">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <p className="skill_note">
                  Also: HTML, CSS, Sass, jQuery, Mongoose, Postman, NoSQL,
                  object-oriented programming, program management, Excel, and
                  Word.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
