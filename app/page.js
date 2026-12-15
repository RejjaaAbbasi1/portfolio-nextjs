import Nav from "../components/Nav";
import RoleTyper from "../components/RoleTyper";
import Doors from "../components/Doors";
import Reveal from "../components/Reveal";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
<div className="wrap hero"><div className="hl">
 <p className="eyebrow">UI/UX designer · Web &amp; app developer · UAJK</p>
 <h1 aria-label="Engineer Rejjaa Qadeer Abbasi"><span style={{ "--i": 0 }}>Engr.</span> <span style={{ "--i": 1 }}>Rejjaa</span> <span style={{ "--i": 2 }}>Qadeer</span> <span style={{ "--i": 3 }}><em>Abbasi</em></span></h1>
 <RoleTyper />
 <p className="lede">I design interfaces in Figma, then build them as websites and mobile apps. I also train machine learning models and teach computers to read images. Open the doors below to walk through my work.</p>
 <div className="cta"><a className="btn p" href="#doors">Open the doors</a><a className="btn" href="#contact">Get in touch</a></div></div>
 <figure className="pf"><img alt="Portrait of Engr. Rejjaa Qadeer Abbasi" src="/images/profile.jpg" /><figcaption>Designer · Developer</figcaption></figure>
 <svg className="ecg" viewBox="0 0 1000 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50H120l12-6 12 6h40l10 0 8 24 12-62 14 70 10-32h50l12-8 14 8h110l10 0 8 24 12-62 14 70 10-32h50l12-8 14 8h120l10 0 8 24 12-62 14 70 10-32h60"/></svg>
 <div className="badges"><div className="bdg"><b>25+</b>Projects</div><div className="bdg"><b>4</b>Subject doors</div><div className="bdg"><b>4</b>Internships and courses</div></div>
</div>

<section id="fyp"><div className="wrap"><h2 className="rv">Final year project</h2><p className="sub rv">A full system I built with my team: AI, backend, web and mobile in one product.</p>
 <div className="fy rv"><div><h3>Trash Tracker</h3><p>A smart, AI-powered waste detection and dispatching system. It scans satellite imagery with a custom-trained YOLOv8 model, finds waste accumulation, converts detections into GPS coordinates and sends field workers to clean them up, with proof photos for accountability. First rollout area: Muzaffarabad. Group project, supervised at UAJK.</p>
  <div><span className="chip">YOLOv8</span><span className="chip">Google Earth Engine</span><span className="chip">FastAPI</span><span className="chip">MySQL</span><span className="chip">React + Leaflet</span><span className="chip">React Native (Expo)</span><span className="chip">JWT auth</span></div>
  <div className="cta"><a className="btn p" href="https://lnkd.in/p/dynsBwBW" target="_blank" rel="noopener">Watch live demo ↗</a></div></div>
 <div className="flow" aria-label="How Trash Tracker works">
<img className="fyimg" alt="YOLOv8 detecting waste on satellite imagery" src="/images/app_tt.jpg" />
<small>YOLOv8 detections on satellite imagery of Muzaffarabad</small><div className="nd"><span className="pin r"></span><div><b>Detected</b>AI finds waste on satellite images</div></div><div className="nd"><span className="pin y"></span><div><b>Assigned</b>Supervisor sends a field worker</div></div><div className="nd"><span className="pin g"></span><div><b>Remediated</b>Worker uploads a live photo, admin approves</div></div></div></div>
</div></section>

<section id="doors"><div className="wrap"><h2 className="rv">Choose a door</h2><p className="sub rv">Each door opens a room with my projects from that subject. Click one.</p>
 <Doors />
</div></section>

<section id="path"><div className="wrap"><h2 className="rv">My journey</h2><p className="sub rv">Where I practised and grew.</p>
 <div className="tl">
  <div className="ev rv"><small>Aug – Oct 2024</small><h3>WordPress Web Design</h3><p>Pentium Institute. Three-month course.</p></div>
  <div className="ev rv"><small>Jul – Sep 2025</small><h3>Intern, Telecom Systems</h3><p>Special Communications Organization (SCO), Muzaffarabad. NGMS, PSTN, FTTH, optical fiber jointing and DSL.</p></div>
  <div className="ev rv"><small>Jul – Sep 2025</small><h3>Web Developer Intern</h3><p>Ezeesol Technology.</p></div>
  <div className="ev rv"><small>Sep 2025</small><h3>Web Developer Intern</h3><p>AI Explain You Science (AIEYS).</p></div>
  <div className="ev rv"><small>Now</small><h3>Software Engineering graduate</h3><p>University of Azad Jammu &amp; Kashmir (UAJK). Learning cloud computing.</p></div>
 </div>
</div></section>

<section id="contact"><div className="wrap contact"><h2 className="rv">Let’s build something together.</h2><p className="sub rv" style={{ margin: "0 auto 24px" }}>Open to internships and junior roles in web, machine learning and cloud.</p>
 <div className="cta rv" style={{ justifyContent: "center" }}><a className="btn p" href="https://github.com/RejjaaAbbasi1">My GitHub</a><a className="btn" href="https://www.linkedin.com/">LinkedIn</a></div>
</div></section>
</main>
<footer>© 2026 Engr. Rejjaa Qadeer Abbasi</footer>
      <Reveal />
    </>
  );
}
