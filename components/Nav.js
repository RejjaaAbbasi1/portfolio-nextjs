"use client";

export default function Nav() {
  const toggle = () => {
    const d = document.documentElement;
    d.dataset.theme = getComputedStyle(d).colorScheme === "dark" ? "light" : "dark";
  };
  return (
    <nav>
      <div className="wrap">
        <a className="logo" href="#top">Engr<i>.</i> R. Abbasi</a>
        <div className="links">
          <a href="#fyp">FYP</a><a href="#doors">Projects</a><a href="#path">Journey</a><a href="#contact">Contact</a>
        </div>
        <button id="theme" aria-label="Switch light or dark mode" onClick={toggle}>Theme</button>
      </div>
    </nav>
  );
}
