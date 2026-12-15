"use client";
import { useEffect, useState } from "react";

const R = ["UI/UX designer", "Web developer", "App developer", "Machine learning builder"];

export default function RoleTyper() {
  const [text, setText] = useState("Web developer");

  useEffect(() => {
    let r = 0, c = 0, del = false, timer;
    const tick = () => {
      const s = R[r];
      c += del ? -1 : 1;
      setText(s.slice(0, c));
      if (!del && c === s.length) { del = true; timer = setTimeout(tick, 1400); return; }
      if (del && !c) { del = false; r = (r + 1) % R.length; }
      timer = setTimeout(tick, del ? 35 : 70);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  return <p className="role" id="role">{text}</p>;
}
