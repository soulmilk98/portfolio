import React, { useRef, useState } from "react";

function ExternalLink({ link }) {
  if (!link?.[0]) return null;
  return <a className="link" href={link[0]} target="_blank" rel="noreferrer">{link[1]}</a>;
}

function ProjectPDF({ pdf, url, title }) {
  const [documentPath, count] = pdf;
  return (
    <>
      <div className="project-media pdf-pages">
        {Array.from({ length: count }, (_, index) => (
          <img key={index} loading="lazy" alt={title + " " + (index + 1) + "쪽"}
            src={process.env.PUBLIC_URL + "/compressed/" + documentPath + url + "-" + (index + 1) + ".png"} />
        ))}
      </div>
      <p className="centered">
        <ExternalLink link={[process.env.PUBLIC_URL + "/" + documentPath + ".pdf", "PDF Download Link"]} />
      </p>
    </>
  );
}

function AppClip({ name, label }) {
  const videoRef = useRef(null);
  const [active, setActive] = useState(false);
  const base = process.env.PUBLIC_URL + "/project_vid/" + name;

  function handlePlay(event) {
    const current = event.currentTarget;
    current.closest(".app-clips")?.querySelectorAll("video").forEach((other) => {
      if (other !== current) other.pause();
    });
  }

  function start() {
    setActive(true);
    const el = videoRef.current;
    if (el) {
      const playPromise = el.play();
      if (playPromise?.catch) playPromise.catch(() => {});
    }
  }

  return (
    <div className="app-clip">
      <div className="app-clip-frame">
        <video
          ref={videoRef}
          src={base + ".mp4"}
          poster={base + ".jpg"}
          preload="none"
          playsInline
          controls={active}
          aria-label={label}
          onPlay={handlePlay}
        />
        {!active && (
          <button type="button" className="app-clip-trigger" aria-label={label + " 영상 재생"} onClick={start}>
            <span className="app-clip-icon" aria-hidden="true" />
          </button>
        )}
      </div>
      <span className="app-clip-label">{label}</span>
    </div>
  );
}

function ProjectDescription({ project }) {
  const videos = project.youtube?.filter(Boolean) || [];
  const paragraphs = project.description || [
    project.mainDescriptionEN, project.mainDescriptionKR, project.subDescription,
  ];
  return (
    <>
      {paragraphs.filter(Boolean).map((text, index) => <p key={index}>{text}</p>)}
      {project.aside && (
        <aside>
          <p>{project.aside}</p>
          <blockquote>{project.quote}</blockquote>
          <p>{project.closing}</p>
        </aside>
      )}
      {project.work && (
        <ul className="project-work">
          {project.work.map(([label, text]) => (
            <li key={label}><strong>{label}</strong> {text}</li>
          ))}
        </ul>
      )}
      {project.results && (
        <section className="project-results">
          <strong>팀 성과</strong>
          <dl>
            {project.results.map(([period, result]) => (
              <div key={period}>
                <dt>{period}</dt>
                <dd>{result}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      <div className="project-links">
        <ExternalLink link={project.link} />
        {project.links?.map((item) => <ExternalLink key={item[0]} link={item} />)}
        {project.id === "rapid" && <ExternalLink link={["https://arxiv.org/abs/2608.13587", "LAK 2026"]} />}
      </div>
      {project.screens && (
        <div className="app-screens">
          {project.screens.map(([name, alt]) => (
            <img key={name} src={process.env.PUBLIC_URL + "/project_img/" + name + ".jpg"} alt={alt} />
          ))}
        </div>
      )}
      {project.clips && (
        <div className="app-clips">
          {project.clips.map(([name, label]) => (
            <AppClip key={name} name={name} label={label} />
          ))}
        </div>
      )}
      {videos.length > 0 && (
        <div className="project-media">
          {videos.map((video, index) => (
            <iframe key={video} src={video} title={project.title + " 영상 " + (index + 1)}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen />
          ))}
        </div>
      )}
      {project.pdf?.[0] && <ProjectPDF pdf={project.pdf} url={project.url} title={project.title} />}
    </>
  );
}

export default function ProjectInfo({ project }) {
  return (
    <article className="project-info">
      <p className="project-heading">{project.title}{project.englishName && " (" + project.englishName + ")"}</p>
      <p className="project-heading">{project.period || project.year}</p>
      {project.scope && <p className="project-heading">{project.company && project.company + " / "}{project.scope}</p>}
      <ProjectDescription project={project} />
      {project.img?.[0] && (
        <div className="project-media">
          {project.img.map((image, index) => {
            const caption = project.captions?.[index];
            const photo = <img key={image} loading="lazy" alt={project.title + " " + (project.imageLabels?.[index] || (index + 1))}
              src={process.env.PUBLIC_URL + "/" + image} />;
            return caption ? <figure key={image}>{photo}<figcaption>{caption}</figcaption></figure> : photo;
          })}
        </div>
      )}
      {project.status === "music" && (
        <>
          <p className="centered">{project.linkCenter[1]}<br />
            <ExternalLink link={[project.linkCenter[0], "Link"]} />
          </p>
          {project.listCenter.map((track, index) => (
            <React.Fragment key={index}>
              <p className="centered">{track}</p><br />
            </React.Fragment>
          ))}
          {project.credits?.map((line) => <p key={line} className="centered">{line}</p>)}
        </>
      )}
    </article>
  );
}
