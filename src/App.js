import React, { useEffect, useState } from "react";
import { HashRouter, Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import { initializeApp } from "firebase/app";
import { getDatabase, onValue, ref } from "firebase/database";
import archive from "./projects_data.json";
import { recentProjects } from "./recentProjects";
import ProjectInfo from "./project";
import AboutLink from "./components/AboutLink";
import AboutPlainText from "./components/AboutPlainText";
import "./App.css";

const database = getDatabase(initializeApp({
  databaseURL: "https://portfolio-79fe6-default-rtdb.firebaseio.com",
}));

function useProjects() {
  const [projects, setProjects] = useState(archive.data);

  // Use the bundled archive until the original Firebase collection is available.
  useEffect(() => onValue(ref(database, "data"), (snapshot) => {
    const data = snapshot.val();
    if (data) setProjects(Object.values(data));
  }, () => setProjects(archive.data)), []);

  return [
    ...recentProjects,
    ...projects
      .filter((item) => item && item.status !== "mus")
      .map((item) => {
        const id = (item.url?.slice(1) || item.title.trim()).toLowerCase();
        return { ...item, id, company: id === "makerble" ? "Geekble" : item.company };
      }),
  ];
}

const columns = [
  ["title", "NAME"],
  ["scopeSort", "SCOPE"],
  ["type", "WORKING TYPE"],
  ["year", "DATE"],
];
const musicPlaylists = "https://www.youtube.com/@iamflatfish/playlists";

function ProjectRow({ project, mobile }) {
  const navigate = useNavigate();
  const pending = project.status === "wip";
  const path = "/" + project.id;
  const name = project.englishName ? project.title + " (" + project.englishName + ")" : project.title;
  const variant = project.status === "music" ? "music" : "";
  function selectRow(event) {
    if (pending || event.target.closest("a")) return;
    navigate(path);
  }

  return (
    <tr className={"project-single-element " + (pending ? "no-grab" : variant)} onClick={selectRow}>
      <td>{pending ? <>{name} <i>(work in progress)</i></> : <Link to={path}>{name}</Link>}</td>
      {!mobile && <td>{project.scopeSort || project.scope}</td>}
      {!mobile && <td>{project.type}</td>}
      <td className="project-date">{project.period || project.year}</td>
    </tr>
  );
}

function ProjectWrapper({ projects, mobile }) {
  const [sort, setSort] = useState({ key: "year", descending: true });
  const visibleColumns = mobile ? [columns[0], columns[3]] : columns;
  function sortBy(key) {
    setSort({ key, descending: sort.key !== key || !sort.descending });
  }

  const ordered = [...projects].sort((a, b) => {
    const result = String(a[sort.key] ?? "").localeCompare(String(b[sort.key] ?? ""), undefined, { numeric: true });
    return sort.descending ? -result : result;
  });
  const companies = [...new Set(projects.map((item) => item.company).filter(Boolean))];
  const outsideWork = ordered.filter((item) => !item.company && item.status !== "music");
  const music = ordered.filter((item) => item.status === "music");

  function group(label, items, link) {
    return (
      <tbody key={label} aria-label={label}>
        <tr>
          <th scope="rowgroup" colSpan={visibleColumns.length}>
            <div className="project-group">
              <span>({mobile ? label : label.toUpperCase()})</span>
              {link}
            </div>
          </th>
        </tr>
        {items.map((project) => (
          <ProjectRow key={project.id} project={project} mobile={mobile} />
        ))}
      </tbody>
    );
  }

  return (
    <section className="project-wrapper">
      <h1 style={{ fontSize: "medium", fontWeight: "normal", paddingLeft: 10 }}>
        {mobile ? "(Works)" : "(WORKS)"}
      </h1>
      <table className="project-table">
        <thead>
          <tr>
            {visibleColumns.map(([key, label]) => (
              <th key={key} align="left" aria-sort={sort.key === key ? (sort.descending ? "descending" : "ascending") : undefined}>
                <button onClick={() => sortBy(key)}>{label}</button>
              </th>
            ))}
          </tr>
        </thead>
        {companies.map((company) => group(
          company, ordered.filter((item) => item.company === company)
        ))}
        {group("Outside Work", outsideWork)}
        {group("Music Project", music,
          <a className="link" href={musicPlaylists} target="_blank" rel="noreferrer">YouTube Playlists</a>
        )}
      </table>
    </section>
  );
}

function NameHeader({ mobile }) {
  return (
    <header className="header">
      <Link to="/" className="header-button">
        윤유상 (YOON YOOSANG){!mobile && " / 넙치 (NUPCHI)"}
      </Link>
      {mobile && <Link to="/about" className="header-button">(ABOUT)</Link>}
    </header>
  );
}

function CVLink() {
  return (
    <div className="about-documents">
      <br />
      CV <a className="link" href={process.env.PUBLIC_URL + "/about_pdf/CV_2026.pdf"}
        target="_blank" rel="noreferrer" aria-label="CV 2026 PDF">(PDF)</a>
    </div>
  );
}

function About({ mobile }) {
  return (
    <section className="about-wrapper about-text-style">
      <div className={mobile ? undefined : "about-intro"}>
        <span className="about-photo" style={{ width: mobile ? 250 : 350 }}>
          <img className="about-portrait" src={process.env.PUBLIC_URL + "/about_img/yoosang.jpg"} alt="윤유상" />
        </span>
        <br />
        {!mobile && <><CVLink /><br /></>}
        <AboutPlainText text="HI! This is NUPCHI" />
        <br />
        <AboutPlainText text="안녕하세요 넙치입니다." />
        <div className="about-fields">
          Product Management · Design · Engineering · Growth Marketing
        </div>
        <br />
      </div>
      <br />
      <b>EXPERIENCE</b>
      <div>
        {recentProjects.filter((item) => item.showInExperience).map((item) => (
          <div key={item.id}>{item.period}, {item.company}, {item.scope} ({item.englishName || item.title})</div>
        ))}
      </div>
      <br />
      <b>EDUCATION</b>
      <div>
        B.S. KAIST, Mechanical Engineering , Industrial Design (Double Major)<br />
        M.S. KAIST, Industrial Design,{" "}
        <a href="https://reflect9.github.io/ael/" target="_blank" rel="noreferrer" className="link">AI &amp; Experience Lab</a>
      </div>
      <br />
      <b>CONTACT</b>
      <AboutLink href="mailto:imflatfish01@gmail.com" text="IMFLATFISH01@GMAIL.COM" />
      <br />
      <AboutLink href="https://www.instagram.com/hogam_im_/" text="IG. @윤유상" />
      <AboutLink href="https://www.instagram.com/flatfish01/" text="IG. @넙치" />
      <br />
      <AboutLink href="https://www.youtube.com/@hogam_im_" text="Youtube. @윤유상(Project)" />
      <AboutLink href="https://www.youtube.com/@iamflatfish" text="Youtube. @넙치(Music)" />
      <AboutLink href={musicPlaylists} text="YouTube Playlists. @넙치" />
      {mobile && <CVLink />}
      <br />
    </section>
  );
}

function Portfolio() {
  const projects = useProjects();
  const { pathname } = useLocation();
  const project = projects.find((item) => "/" + item.id === pathname);
  const mobile = useMediaQuery({ query: "(max-width:768px)" });
  const title = project?.title;

  useEffect(() => {
    document.title = title ? title + " — Yoosang Yoon" : "Yoosang Yoon";
    if (mobile) window.scrollTo(0, 0);
  }, [title, pathname, mobile]);

  const detail = project ? <ProjectInfo project={project} /> : <About mobile={mobile} />;
  const index = <ProjectWrapper projects={projects} mobile={mobile} />;

  if (["/toeic", "/ai-coach", "/exam-world"].includes(pathname)) {
    return <Navigate to="/orzo" replace />;
  }

  if (mobile) {
    return (
      <main className="main-section-mo">
        <section className="section-style-mo">
          <NameHeader mobile />
          {project || pathname === "/about" ? detail : index}
        </section>
      </main>
    );
  }

  return (
    <main className="main-section">
      <section className="section-style" style={{ borderRight: "solid 1px black" }}>
        <NameHeader />
        {index}
        <footer className="footer">
          <a href="mailto:imflatfish01@gmail.com">IMFLATFISH01@GMAIL.COM</a>
        </footer>
      </section>
      <section key={pathname} className="section-style">
        <header className="header">
          {project && <Link className="header-button" to="/">
            {project.status === "music" ? "Music" : project.scopeSort}
          </Link>}
          <Link className="header-button" to="/about">(ABOUT)</Link>
        </header>
        {detail}
      </section>
    </main>
  );
}

export default function App() {
  return <HashRouter><Portfolio /></HashRouter>;
}
