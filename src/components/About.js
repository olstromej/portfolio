import { useState } from "react";

const coastGuardPoints = [
  "Coached and mentored 150+ active-duty members on military operations, training requirements, data entry, which resulted in 50 percent increase in team safety and intentional culture-building.",
  "Managed vessel reporting (data-entry) for 1000+ hours of operations, maintenance, and crew readiness, resulting in 100% OKR evaluation.",
  "Led and oversaw $750K in maintenance projects on-site to ensure optimized vessel operations, ensuring safety for crew of 100+ service members.",
  "Respond to search and rescue cases and provide emergency trauma care to wounded civilians.",
  "Create training plans that would maintain qualifications to 60 people on a bi-annual basis.",
  "Responded to non-compliant vessels and ensure compliance to all federal laws and regulations.",
  "Developed, maintained, and facilitated 4 tech onboarding programs, resulting in 30+ certified members.",
  "Coordinated +500 hours of scheduled maintenance and inspections, resulting in 98% federal leadership rate.",
  "Organized and led emergency response drills to efficiently increase response time for search and rescue response, which increased response times by 75%.",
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
            <h3 className="subtitle">About Me</h3>
            <h3 className="title">Biography</h3>
            <p className="desc">
              I am a challenge-driven systems/software engineer and veteran of
              the United States Coast Guard. I have always been able to maintain
              a positive attitude at work even while making life-saving
              split-second decisions and will provide my team with a unique
              perspective from these experiences. My dedication to my work, the
              constant drive to be successful, and the willingness to always
              provide support to any team I am on are reasons I will be an
              indispensable member of any team!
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
                    <th>Address</th>
                    <th>Durham, N.C.</th>
                  </tr>
                  <tr>
                    <th>Email</th>
                    <th>
                      <a href="mailto:eddieolstrom1@gmail.com">
                        eddieolstrom1@gmail.com
                      </a>
                    </th>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="resumo_fn_tabs">
            <div className="tab_header">
              <ul>
                <li className={activeList("tab1")}>
                  <a href="#about" onClick={(event) => openTab(event, "tab1")}>
                    Experience
                  </a>
                </li>
                <li className={activeList("tab2")}>
                  <a href="#about" onClick={(event) => openTab(event, "tab2")}>
                    Education
                  </a>
                </li>
                <li className={activeList("tab3")}>
                  <a href="#about" onClick={(event) => openTab(event, "tab3")}>
                    Skills
                  </a>
                </li>
              </ul>
            </div>
            <div className="tab_content">
              <div id="tab1" className={`tab_item ${activeList("tab1")}`}>
                <div className="resumo_fn_boxed_list">
                  <ul>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>Fidelity Investments</h5>
                          <span>( June 2023 — Present )</span>
                        </div>
                        <h3>L3 Systems Engineer</h3>
                        <p>
                          Systems engineer supporting secure financial messaging
                          infrastructure: message routing and integration,
                          scripting and automation for file and queue-based
                          transfers, and 24/7 on-call incident response.
                        </p>
                      </div>
                    </li>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>General Assembly — New York City</h5>
                          <span>( November 2022 — February 2023 )</span>
                        </div>
                        <h3>Software Engineering Immersive</h3>
                        <p>
                          Successfully completed three month, 420-hour full-time
                          and full stack program conducted in-person providing
                          experience with the latest front-end and backend
                          programming languages, tools, and methodologies
                          including: HTML, CSS, SASS, Javascript, jQuery,
                          PostgreSQL, MongoDB, Python, Django, Express, NodeJS,
                          and React.
                        </p>
                      </div>
                    </li>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>United States Coast Guard</h5>
                          <span>( 2015 — 2022 )</span>
                        </div>
                        <h3>Boatswain&apos;s Mate</h3>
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
              <div id="tab2" className={`tab_item ${activeList("tab2")}`}>
                <div className="resumo_fn_boxed_list">
                  <ul>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>Saint Leo University</h5>
                        </div>
                        <h3>MBA</h3>
                        <p>Completed.</p>
                      </div>
                    </li>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>Saint Leo University</h5>
                        </div>
                        <h3>MS in Cybersecurity</h3>
                        <p>Completed.</p>
                      </div>
                    </li>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>American Public University System</h5>
                          <span>( 2021 — 2022 )</span>
                        </div>
                        <h3>Bachelor Degree</h3>
                        <p>
                          Graduated with a Bachelors Degree in Information
                          Technology, where I achieved a 3.96 GPA, maintained
                          Deans List recognition, and graduated with honors.
                        </p>
                      </div>
                    </li>
                    <li>
                      <div className="item">
                        <div className="item_top">
                          <h5>Saint Leo University</h5>
                          <span>( 2017 — 2018 )</span>
                        </div>
                        <h3>Bachelor Degree</h3>
                        <p>
                          Graduated with a Bachelors Degree in Criminal Justice
                          with a Concentration in Homeland Security, where I
                          achieved a 3.75 GPA.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div id="tab3" className={`tab_item ${activeList("tab3")}`}>
                <ul className="skill_names">
                  <li>JavaScript</li>
                  <li>Python &amp; Django</li>
                  <li>React</li>
                  <li>SQL</li>
                </ul>
                <div className="resumo_fn_desc">
                  <p>
                    Full List of Skills: Full-Stack Development · JavaScript ·
                    React.js · Back-End Web Development · SQL · MongoDB ·
                    Mongoose ODM · jQuery · Django · NoSQL · Postman API ·
                    Relational Databases · REST APIs · Node.js · Express.js ·
                    GitHub · Git · PostgreSQL · Front-End Development · Python
                    (Programming Language) · Microsoft Excel · Object-Oriented
                    Programming (OOP) · Cascading Style Sheets (CSS) · HTML ·
                    Program Management · Microsoft Word · Troubleshooting ·
                    Teamwork · Critical Thinking · Time Management · Web
                    Development
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
