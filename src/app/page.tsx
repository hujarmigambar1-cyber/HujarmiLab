const assetBase = process.env.NODE_ENV === "production" ? "/HujarmiLab" : "";

const disciplines = [
  { n:"01", title:"Software Engineering", detail:"Applications, platforms & systems", icon:"⌘" },
  { n:"02", title:"Artificial Intelligence", detail:"AI, intelligent agents & automation", icon:"✳" },
  { n:"03", title:"Cloud Infrastructure", detail:"Servers, networking & deployment", icon:"◈" },
  { n:"04", title:"Innovation Lab", detail:"Experiments, prototypes & ideas", icon:"⌬" }
];
const projects = [
  { name:"Kontrakanku", category:"SOFTWARE ENGINEERING", status:"IN DEVELOPMENT", description:"A rental property management platform exploring practical workflows across desktop, web, and mobile.", tags:["Delphi","Android","Cloud"], letter:"K" },
  { name:"RookArena", category:"ARTIFICIAL INTELLIGENCE", status:"EXPERIMENTAL", description:"An experimental arena for observing AI agents compete in chess through configurable model providers.", tags:["AI Agents","Chess","APIs"], letter:"R" },
  { name:"KaggleOS", category:"CLOUD INFRASTRUCTURE", status:"EXPERIMENTAL", description:"A cloud-lab environment exploring desktop and service workflows in hosted notebook infrastructure.", tags:["Python","Linux","Cloud Lab"], letter:"K" },
  { name:"RR-CloudLab", category:"INFRASTRUCTURE RESEARCH", status:"EXPERIMENTAL", description:"Virtualization and remote-access experiments focused on learning, testing, and documenting infrastructure behavior.", tags:["QEMU","Virtualization","Testing"], letter:"R" }
];
const Arrow = () => <span aria-hidden="true" className="arrow">↗</span>;
export default function Home() {
 return <main>
  <header className="header">
   <a className="brand" href="#home" aria-label="HUJARMI LAB home"><img src={`${assetBase}/brand/hujarmi-lab-mark.svg`} alt="" /><span><b>HUJARMI LAB</b><small>TECHNOLOGY &amp; INNOVATION</small></span></a>
   <nav aria-label="Main navigation"><a className="active" href="#home">Home</a><a href="#about">About</a><a href="#expertise">Expertise</a><a href="#projects">Projects</a><a href="#lab">Innovation Lab</a><a href="#insights">Insights</a></nav>
   <a className="header-cta" href="#contact">Let&apos;s Talk <Arrow /></a>
  </header>
  <section className="hero shell" id="home">
   <div className="grid-bg" aria-hidden="true"/><div className="hero-copy">
    <div className="eyebrow"><i/> INDEPENDENT TECHNOLOGY PLATFORM</div>
    <h1>Technology<br/><em>Beyond Boundaries.</em></h1>
    <p>Exploring the intersection of software engineering, artificial intelligence, cloud infrastructure and digital innovation.</p>
    <div className="actions"><a className="button primary" href="#projects">Explore Projects <Arrow/></a><a className="button quiet" href="#about">Discover More ↓</a></div>
    <div className="hero-note"><span>01 / 04</span><i/> EXPLORE. EXPERIMENT. ENGINEER.</div>
   </div>
   <div className="hero-visual" aria-hidden="true"><div className="ring r1"/><div className="ring r2"/><div className="ring r3"/><div className="core"><b>H</b><small>LAB</small></div><i className="node n1"/><i className="node n2"/><i className="node n3"/><span className="visual-top">SYSTEMS / 001</span><span className="visual-bottom">IDEAS INTO SYSTEMS <b>● ONLINE</b></span></div>
   <div className="hero-foot"><span>INDEPENDENT BY DESIGN</span><span>BASED ON CURIOSITY &amp; ENGINEERING</span><span>EST. 2026</span></div>
  </section>
  <section className="intro"><div className="shell intro-inner"><p>AN OPEN SPACE FOR<br/><b>BUILDING WHAT&apos;S NEXT.</b></p><span>A personal technology lab for turning curiosity into practical experiments, useful software, and documented learning.</span></div></section>
  <section className="shell section" id="expertise"><div className="section-head"><div><label>01 — WHAT I EXPLORE</label><h2>Ideas meet<br/><em>engineering.</em></h2></div><p>Four connected disciplines. One continuous process of learning, building, testing, and improving.</p></div>
   <div className="discipline-grid">{disciplines.map(d=><article className="discipline" key={d.n}><div><small>{d.n}</small><b>{d.icon}</b></div><h3>{d.title}</h3><p>{d.detail}</p><i/></article>)}</div>
  </section>
  <section className="projects" id="projects"><div className="shell section"><div className="section-head"><div><label>02 — SELECTED WORK</label><h2>Built to explore.<br/><em>Made to learn.</em></h2></div><p>A selection of ongoing builds and technical experiments. Each project is presented with its current status, not just its ambition.</p></div>
   <div className="project-grid">{projects.map((p,i)=><article className="project" key={p.name}><div className={"project-art art-"+(i+1)}><small>HL / 0{i+1}</small><b>{p.letter}</b><span>{p.category}</span></div><div className="project-meta"><span>{p.category}</span><span>{p.status}</span></div><h3>{p.name}</h3><p>{p.description}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div>
   <p className="disclaimer">Project descriptions reflect current development and experimentation. Features and availability may change.</p>
  </div></section>
  <section className="shell about section" id="about"><div className="about-art"><img src={`${assetBase}/brand/hujarmi-lab-mark.svg`} alt="HUJARMI LAB H monogram"/></div><div><label>03 — ABOUT THE LAB</label><h2>Independent thinking.<br/><em>Practical building.</em></h2><p>HUJARMI LAB is a personal technology platform documenting the process of exploring ideas, engineering software, experimenting with AI, and learning through infrastructure projects.</p><p>Not a promise of perfection. A commitment to curiosity, honest experiments, and continuous improvement.</p><a className="text-link" href="#contact">More about this journey <Arrow/></a></div></section>
  <section className="lab" id="lab"><div className="shell lab-inner"><div><label>04 — THE EXPERIMENTAL SPACE</label><h2>Welcome to the<br/><em>Innovation Lab.</em></h2></div><div><p>Where prototypes are tested, assumptions are challenged, and lessons are documented. Some experiments work. Others reveal what needs to change.</p><small>TEST / LEARN / ITERATE</small></div></div></section>
  <section className="shell section" id="insights"><div className="section-head"><div><label>05 — NOTES &amp; KNOWLEDGE</label><h2>Insights in<br/><em>progress.</em></h2></div><p>Technical notes, build logs, tutorials, and lessons from the lab. Articles will appear here as they are published.</p></div><div className="empty"><b>COMING INTO FOCUS</b><span>Ideas are being documented. Check back for field notes from the lab.</span><i>＋</i></div></section>
  <section className="contact" id="contact"><div className="shell"><label>HAVE AN IDEA?</label><h2>Let&apos;s build something<br/><em>meaningful.</em></h2><p>Open to thoughtful conversations and meaningful technology collaborations.</p><a className="button primary" href="https://github.com/hujarmigambar1-cyber">Connect on GitHub <Arrow/></a></div></section>
  <footer><div className="shell footer-inner"><a className="brand" href="#home"><img src={`${assetBase}/brand/hujarmi-lab-mark.svg`} alt=""/><span><b>HUJARMI LAB</b><small>TECHNOLOGY &amp; INNOVATION</small></span></a><p>Explore. Experiment. Engineer.</p><small>© 2026 HUJARMI LAB. BUILT WITH CURIOSITY.</small></div></footer>
 </main>;
}