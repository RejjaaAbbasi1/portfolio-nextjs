import { G, IMG } from "../data/projects";

export default function ProjectCard({ p, i, door }) {
  const [title, desc, tags, live, featured, img, hideCode] = p;
  return (
    <article className={"card" + (featured ? " f" : "")} style={{ animationDelay: i * 70 + "ms" }}>
      {img && (
        <img className={"shot" + (/^(ml_|cv_)/.test(img) ? " ct" : "")} alt={"Screenshot of " + title} loading="lazy" src={IMG[img]} />
      )}
      <h3>{title}</h3>
      <p>{desc}</p>
      <div>{tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
      <div className="lk">
        {live && <a href={live} target="_blank" rel="noopener">{door.k === "ui" ? "View in Figma" : "Live demo"} ↗</a>}
        {door.repo && !hideCode && <a href={G + door.repo} target="_blank" rel="noopener">Code on GitHub ↗</a>}
      </div>
    </article>
  );
}
