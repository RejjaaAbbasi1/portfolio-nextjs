"use client";
import { useEffect, useRef, useState } from "react";
import { D } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function Doors() {
  const [open, setOpen] = useState(null);
  const room = useRef(null);
  const d = D.find((x) => x.k === open);

  useEffect(() => {
    if (!open || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const t = setTimeout(() => room.current.scrollIntoView({ behavior: "smooth", block: "start" }), 500);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <>
      <div className="doors" id="doorRow">
        {D.map((x) => (
          <button key={x.k} className="door" aria-expanded={open === x.k} aria-label={"Open " + x.n}
            onClick={() => setOpen(open === x.k ? null : x.k)}>
            <div className="frame">
              <div className="inside">Welcome in<small>{x.p.length} projects</small></div>
              <div className="leaf l"><b>{x.a}</b></div>
              <div className="leaf r"><b>{x.b}</b><span>Tap to open</span></div>
            </div>
          </button>
        ))}
      </div>
      <div id="room" ref={room}>
        {d && (
          <div className="room" key={d.k}>
            <h3>{d.n}</h3>
            <p>{d.d}</p>
            <div className="grid">
              {d.p.map((p, i) => <ProjectCard key={p[0]} p={p} i={i} door={d} />)}
            </div>
          </div>
        )}
      </div>
      {!d && <p className="hint" id="hint">Tap a door to step inside ↑</p>}
    </>
  );
}
