import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Award, BrainCircuit, BriefcaseBusiness,
  Check, ChevronRight, Code2, Database, Download, ExternalLink, Github, GraduationCap,
  Linkedin, Mail, MapPin, Menu, Network, ScanLine, Sparkles, X, Zap, Activity,
  BarChart3, Layers3, Terminal, Workflow, FileText
} from 'lucide-react';
import './styles.css';

const baseUrl = import.meta.env.BASE_URL;

const links = {
  github: 'https://github.com/Omkar19960',
  linkedin: 'https://www.linkedin.com/in/omkar-mortale-a2021b374/',
  email: 'mailto:omkarmortale29@gmail.com',
  resume: `${baseUrl}assets/Omkar_Mortale_Resume.pdf`
};

const projects = [
  {
    id: '01', category: 'FORECASTING', label: 'TIME SERIES · DEPLOYMENT', title: 'Hourly Energy Load Forecasting',
    summary: 'A complete forecasting workflow built around model benchmarking, feature engineering and an interactive Streamlit experience.',
    challenge: 'Make hourly electricity-load forecasts useful beyond a notebook: compare models fairly and let users explore predictions across different time horizons.',
    approach: ['Prepared approximately 143K rows of hourly PJM-West load data.', 'Engineered lag, rolling-window, calendar, season and holiday features.', 'Benchmarked ARIMA, SARIMA, LSTM, RNN and XGBoost on a shared 30-day hold-out.', 'Tuned XGBoost with RandomizedSearchCV and implemented recursive forecasting.'],
    outcome: 'The tuned XGBoost model achieved R² 0.986 and MAE 97 MW on the stated hold-out evaluation. A Streamlit dashboard provides forecasts, model comparison, heatmaps, filters and CSV export.',
    stack: ['Python', 'Pandas', 'XGBoost', 'Time Series', 'Streamlit'],
    github: 'https://github.com/Omkar19960/Forecasting-Power-supply',
    live: 'https://p701-power-supply-demand-asyvfer77vf9mqgte68e7k.streamlit.app/',
    featured: true, icon: Activity, visual: 'energy'
  },
  {
    id: '02', category: 'MACHINE LEARNING', label: 'CLASSIFICATION · PREDICTIVE ANALYTICS', title: 'Customer Churn Prediction',
    summary: 'A classification project exploring customer churn patterns and how predictive modelling can support retention-focused decisions.',
    challenge: 'Use customer data to identify patterns associated with churn and frame the problem as a supervised learning task.',
    approach: ['Explore the dataset and understand churn distribution.', 'Prepare data for model training and evaluation.', 'Apply classification-oriented machine learning workflows.', 'Interpret model results in the context of customer retention.'],
    outcome: 'A portfolio project demonstrating an end-to-end churn prediction workflow. See the repository for the exact dataset, models and evaluation results.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Classification'],
    github: 'https://github.com/Omkar19960/customer-churn-prediction-ml',
    featured: false, icon: BrainCircuit, visual: 'churn'
  },
  {
    id: '03', category: 'RECOMMENDER SYSTEM', label: 'COLLABORATIVE FILTERING · APP', title: 'Voyage Analytics',
    summary: 'A hotel and place recommendation application designed to suggest destinations using collaborative filtering.',
    challenge: 'Provide useful recommendations for known users while still offering a helpful experience when a user is not found.',
    approach: ['Use collaborative filtering to identify similar users.', 'Generate hotel and place recommendations from similar-user patterns.', 'Provide a popular-place fallback for unknown users.', 'Build an interactive Streamlit interface with place details.'],
    outcome: 'A working recommendation-system project combining model inference and a user-facing application. See the repository for implementation details.',
    stack: ['Python', 'Collaborative Filtering', 'Pandas', 'Streamlit'],
    github: 'https://github.com/Omkar19960/voyage-analytics-mlops',
    featured: false, icon: Network, visual: 'voyage'
  }
];

const skillGroups = [
  { icon: Code2, title: 'Programming', detail: 'Writing and querying', skills: ['Python', 'SQL'] },
  { icon: Database, title: 'Data foundations', detail: 'Preparing data for decisions', skills: ['Pandas', 'NumPy', 'Data Cleaning', 'EDA', 'Statistical Analysis'] },
  { icon: BrainCircuit, title: 'Machine learning', detail: 'Learning patterns from data', skills: ['Scikit-learn', 'XGBoost', 'Classification', 'Forecasting'] },
  { icon: Network, title: 'Deep learning', detail: 'Neural network fundamentals', skills: ['TensorFlow', 'PyTorch', 'LSTM', 'RNN'] },
  { icon: BarChart3, title: 'Visualization', detail: 'Making insights understandable', skills: ['Matplotlib', 'Tableau', 'Data Visualization'] },
  { icon: Workflow, title: 'Apps & workflow', detail: 'Building and shipping projects', skills: ['Streamlit', 'Flask', 'Git', 'GitHub', 'Jupyter', 'VS Code'] },
  { icon: Layers3, title: 'Databases', detail: 'Working with structured data', skills: ['MySQL', 'PostgreSQL'] }
];

const fade = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: .55, ease: 'easeOut' } } };

const toolIcons = {
  Python: 'python/python-original.svg', SQL: 'mysql/mysql-original.svg', Pandas: 'pandas/pandas-original.svg',
  NumPy: 'numpy/numpy-original.svg', 'Scikit-learn': 'scikitlearn/scikitlearn-original.svg', TensorFlow: 'tensorflow/tensorflow-original.svg',
  PyTorch: 'pytorch/pytorch-original.svg', Matplotlib: 'matplotlib/matplotlib-original.svg', Tableau: 'tableau/tableau-original.svg',
  Streamlit: 'streamlit/streamlit-original.svg', Flask: 'flask/flask-original.svg', Git: 'git/git-original.svg',
  GitHub: 'github/github-original.svg', Jupyter: 'jupyter/jupyter-original.svg', 'VS Code': 'vscode/vscode-original.svg',
  MySQL: 'mysql/mysql-original.svg', PostgreSQL: 'postgresql/postgresql-original.svg'
};

function ToolMark({ name }) {
  const icon = toolIcons[name];
  const fallback = name === 'XGBoost' ? 'XGB' : name === 'LSTM' ? 'LSTM' : name === 'RNN' ? 'RNN' : name.slice(0, 2).toUpperCase();
  return <span className="skill-mark" title={name}>{icon
    ? <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}`} alt="" loading="lazy" onError={event => { event.currentTarget.style.display = 'none'; }} />
    : <b>{fallback}</b>}<span>{name}</span></span>;
}

function App() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selected, setSelected] = useState(null);
  const [menu, setMenu] = useState(false);
  const [intro, setIntro] = useState(true);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const filters = ['ALL', 'FORECASTING', 'MACHINE LEARNING', 'RECOMMENDER SYSTEM'];
  const visibleProjects = useMemo(() => activeFilter === 'ALL' ? projects : projects.filter(p => p.category === activeFilter), [activeFilter]);
  const closeMenu = () => setMenu(false);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    const sections = ['home','about','expertise','work','journey','credentials','contact']
      .map(id => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-18% 0px -58%', threshold: [0.05, 0.25, 0.5] });
    sections.forEach(section => observer.observe(section));
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  return <div className="site-shell">
    <div className="reading-progress" style={{width:`${progress}%`}} aria-hidden="true" />
    <AnimatePresence>{intro && <motion.div className="cinema-intro" initial={{opacity:1}} exit={{opacity:0,scale:1.03}} transition={{duration:.7}}><button onClick={()=>setIntro(false)}>SKIP INTRO</button><motion.div className="cinema-mark" initial={{scale:.8,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:.85,ease:'easeOut'}}><span>DATA • MODELS • INTELLIGENCE</span><strong>OMKAR</strong><small>THE SERIES</small></motion.div></motion.div>}</AnimatePresence>
    <div className="noise" aria-hidden="true" />
    <header className="topbar">
      <nav className="nav container">
        <a href="#home" className="wordmark" onClick={closeMenu}><span className="wordmark-icon">OM<span>.</span></span><span className="wordmark-name">OMKAR MORTALE</span></a>
        <button className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button>
        <div className={`nav-menu ${menu ? 'is-open' : ''}`}>
          {['About','Expertise','Work','Journey','Credentials'].map(item => <a key={item} className={activeSection === item.toLowerCase() ? 'active' : ''} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14}/></a>
        </div>
      </nav>
    </header>

    <main>
      <nav className="chapter-rail" aria-label="Page chapters">{[['01','home','Start'],['02','about','Story'],['03','expertise','Skills'],['04','work','Projects'],['05','journey','Journey'],['06','credentials','Awards'],['07','contact','Contact']].map(([num,id,label])=> <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''}><span>{num}</span><i/><b>{label}</b></a>)}</nav>
      <section className="hero container" id="home">
        <div className="hero-gridline" />
        <motion.div className="hero-content" initial="hidden" animate="show" variants={{show:{transition:{staggerChildren:.11}}}}>
          <motion.div className="availability" variants={fade}><span className="availability-dot"/> PORTFOLIO / 2026 <span className="availability-line"/> PUNE, INDIA</motion.div>
          <motion.p className="hero-overline" variants={fade}>HELLO, I'M OMKAR —</motion.p>
          <motion.h1 variants={fade}>I turn data into<br/><span className="type-gradient">decisions.</span></motion.h1>
          <motion.p className="hero-description" variants={fade}>Aspiring <b>Machine Learning Engineer</b>, <b>Data Scientist</b> and <b>AI Engineer</b> building practical solutions with data, predictive models and thoughtful applications.</motion.p>
          <motion.div className="hero-ctas" variants={fade}>
            <a href="#work" className="btn-main">Explore my work <ArrowUpRight size={17}/></a>
            <a href={links.resume} className="btn-secondary" download><Download size={15}/> Get resume</a>
          </motion.div>
          <motion.div className="hero-social" variants={fade}><a href={links.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><span><MapPin size={15}/> Pune, Maharashtra</span></motion.div>
        </motion.div>

        <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.85,delay:.2}}>
          <div className="visual-index">FIG. 01 <span>HUMAN × MACHINE</span></div>
          <div className="portrait-frame"><div className="portrait-backdrop"/><img src={`${baseUrl}assets/omkar-profile.jpg`} alt="Omkar Mortale"/><div className="portrait-scan"/></div>
          <div className="portrait-caption"><span className="caption-mark">OM</span><span><b>Omkar Mortale</b><small>DATA SCIENCE · MACHINE LEARNING · AI</small></span><ArrowUpRight size={17}/></div>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="float-note note-a"><span className="note-icon"><BrainCircuit size={15}/></span><span>MODEL THINKING<small>From data to prediction</small></span></div>
          <div className="float-note note-b"><span className="note-icon cyan"><Activity size={15}/></span><span>REAL-WORLD DATA<small>Explore · build · improve</small></span></div>
          <div className="visual-cross cross-a">+</div><div className="visual-cross cross-b">+</div>
        </motion.div>
        <a href="#about" className="hero-bottom-link"><span>SCROLL TO DISCOVER</span><ArrowDownRight size={17}/></a>
        <div className="hero-side-label">INDEPENDENT THINKING / CONTINUOUS LEARNING</div>
      </section>

      <section className="episode-section">
        <div className="container">
          <div className="episode-heading"><div><span>CONTINUE EXPLORING</span><p>Choose an episode. Progress through my work.</p></div><b>01 — 06</b></div>
          <div className="episode-row">
            {[['01','The Full Story','About • Skills • Work','about'],['02','The Experience','Internship • Timeline','journey'],['03','The Build','Projects • Live demos','work'],['04','The Toolkit','Python • ML • SQL','expertise'],['05','The Credentials','Certificates • Learning','credentials'],['06','The Next Chapter','Contact • Collaboration','contact']].map(([num,title,detail,href])=> <a className="episode-card" href={`#${href}`} key={num}><div className="episode-cover"><span>OM</span><i>{num}</i><b>▶</b></div><div className="episode-info"><small>EPISODE {num}</small><strong>{title}</strong><span>{detail}</span></div></a>)}
          </div>
        </div>
      </section>

      <section className="proof-strip">
        <div className="container proof-inner">
          <div className="proof-intro"><span className="micro-label">A FEW SIGNALS</span><p>Built through<br/>hands-on work.</p></div>
          <div className="proof-stat"><strong>143K<span>+</span></strong><small>Hourly data rows explored</small></div>
          <div className="proof-stat"><strong>0.986</strong><small>R² · energy forecasting project</small></div>
          <div className="proof-stat"><strong>05</strong><small>Forecasting models benchmarked</small></div>
          <div className="proof-stat proof-award"><Award size={22}/><strong>GOLD</strong><small>NASSCOM · Data Science</small></div>
        </div>
        <div className="container proof-footnote">Forecasting figures are from the project evaluation described in the supplied resume.</div>
      </section>

      <section className="section container" id="about">
        <SectionHead number="01" label="THE PERSON BEHIND THE PROJECTS" title={<>Curiosity first.<br/><em>Evidence always.</em></>} />
        <div className="about-layout">
          <div className="about-lead"><span className="big-quote">“</span><p>I like the space where <b>analytical thinking</b>, experimentation and useful technology meet.</p><div className="about-signature">OMKAR MORTALE <span>— DATA / AI</span></div></div>
          <div className="about-copy"><p>I'm based in Pune, India, and currently pursuing a Bachelor of Computer Science at Swami Ramanand Teerth Marathwada University, Nanded.</p><p>My hands-on work spans hourly energy forecasting, customer churn prediction and recommendation systems. During my Data Science internship at AI Variant, I worked on preparing time-series data, comparing forecasting models and building an interactive Streamlit dashboard.</p><p>I’m focused on strengthening my foundations and turning what I learn into projects that can be explored, tested and explained.</p>
            <div className="about-mini-grid"><div><GraduationCap/><span><b>Education</b><small>Bachelor of Computer Science<br/>Currently pursuing</small></span></div><div><BriefcaseBusiness/><span><b>Experience</b><small>Data Science Intern<br/>AI Variant</small></span></div></div>
          </div>
        </div>
      </section>

      <section className="section expertise-section" id="expertise"><div className="container">
        <SectionHead number="02" label="CAPABILITIES & TOOLKIT" title={<>A practical<br/><em>technical toolkit.</em></>} note="Technologies and methods represented in my current project work and learning." />
        <div className="skills-layout"><div className="skills-aside"><div className="skills-aside-mark"><ScanLine size={30}/></div><h3>Learn.<br/>Apply.<br/><span>Iterate.</span></h3><p>My approach is to understand the problem first, choose tools that fit, then evaluate the result with evidence.</p><div className="aside-code">PYTHON · DATA · MODELS</div></div>
          <div className="skills-grid">{skillGroups.map((group,i)=><motion.article className="skill-tile" key={group.title} initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={fade} transition={{delay:i*.04}}><div className="skill-tile-top"><group.icon size={19}/><span>0{i+1}</span></div><h3>{group.title}</h3><p>{group.detail}</p><div className="skill-pills">{group.skills.map(skill=><ToolMark key={skill} name={skill}/>)}</div></motion.article>)}</div>
        </div>
      </div></section>

      <section className="section container" id="work">
        <SectionHead number="03" label="SELECTED PROJECTS" title={<>Work that makes<br/><em>ideas tangible.</em></>} note="A closer look at the problems, methods and outcomes behind selected projects." />
        <div className="project-toolbar"><span className="micro-label">PROJECT INDEX / 03</span><div className="filter-row">{filters.map(f=><button key={f} className={activeFilter===f?'active':''} onClick={()=>setActiveFilter(f)}>{f}</button>)}</div></div>
        <div className="project-grid">{visibleProjects.map((project,i)=><motion.article className={`project-card project-${project.visual}`} key={project.id} layout initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.35,delay:i*.05}}>
          <div className="project-art"><div className="art-top"><span>PROJECT / {project.id}</span><span>{project.label}</span></div><div className={`art-graphic ${project.visual}`}>
            {project.visual==='energy' && <><div className="energy-kpi"><small>MODEL PERFORMANCE</small><b>R² <span>0.986</span></b><small>HOLD-OUT EVALUATION</small></div><svg viewBox="0 0 500 190" preserveAspectRatio="none"><defs><linearGradient id="energyFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7bd9e9" stopOpacity=".35"/><stop offset="1" stopColor="#7bd9e9" stopOpacity="0"/></linearGradient></defs><path d="M0 145 C35 130 40 80 75 95 S120 145 150 102 S185 50 220 75 S260 135 290 88 S330 105 360 48 S405 82 430 40 S470 60 500 12 L500 190 L0 190Z" fill="url(#energyFill)"/><path d="M0 145 C35 130 40 80 75 95 S120 145 150 102 S185 50 220 75 S260 135 290 88 S330 105 360 48 S405 82 430 40 S470 60 500 12" fill="none" stroke="#7bd9e9" strokeWidth="2.5"/></svg></>}
            {project.visual==='churn' && <><div className="churn-rings"><span>ML</span></div><div className="churn-bars"><i/><i/><i/><i/><i/><i/></div><div className="graphic-caption">CUSTOMER SIGNALS → PREDICTION</div></>}
            {project.visual==='voyage' && <><div className="voyage-orb"/><div className="voyage-panel"><Sparkles size={16}/><small>PERSONALISED DISCOVERY</small><b>Find a place<br/>to remember.</b><span>SIMILAR USERS · RECOMMENDATIONS</span></div></>}
          </div><div className="art-bottom"><span>{project.category}</span><span>↗</span></div></div>
          <div className="project-body"><div className="project-meta"><span>{project.id} / FEATURED WORK</span><project.icon size={18}/></div><h3>{project.title}</h3><p>{project.summary}</p><div className="project-stack">{project.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-actions"><button onClick={()=>setSelected(project)}>Explore case study <ArrowRight size={15}/></button><a href={project.github} target="_blank" rel="noreferrer" aria-label="Open GitHub repository"><Github size={17}/></a>{project.live&&<a href={project.live} target="_blank" rel="noreferrer" aria-label="Open live project"><ExternalLink size={16}/></a>}</div></div>
        </motion.article>)}</div>
      </section>

      <section className="section journey-section" id="journey"><div className="container">
        <SectionHead number="04" label="EXPERIENCE & EDUCATION" title={<>A journey of<br/><em>building capability.</em></>} />
        <div className="journey-list">
          <article className="journey-item"><div className="journey-date">JUN 2026 — SEP 2026<span>INTERNSHIP</span></div><div className="journey-node"><BriefcaseBusiness size={17}/></div><div className="journey-detail"><h3>Data Science Intern <span>· AI Variant</span></h3><p className="journey-location">Bangalore, India</p><ul><li>Prepared hourly electricity-load data and engineered lag, rolling-window, calendar, season and holiday features.</li><li>Benchmarked ARIMA, SARIMA, LSTM, RNN and XGBoost; tuned XGBoost using RandomizedSearchCV.</li><li>Evaluated models on a shared 30-day hold-out using MAE, RMSE and R²; implemented recursive forecasting.</li><li>Built a Streamlit dashboard with a model leaderboard, forecast viewer, heatmaps, filters and CSV export.</li></ul></div></article>
          <article className="journey-item"><div className="journey-date">CURRENTLY PURSUING<span>EDUCATION</span></div><div className="journey-node"><GraduationCap size={18}/></div><div className="journey-detail"><h3>Bachelor of Computer Science</h3><p className="journey-location">Swami Ramanand Teerth Marathwada University · Nanded</p><p>Building a computer science foundation while developing practical skills in data science, machine learning and application development.</p></div></article>
        </div>
      </div></section>

      <section className="section container" id="credentials"><SectionHead number="05" label="CERTIFICATIONS" title={<>Learning, assessed<br/><em>and recognised.</em></>} note="Open a credential to view the original certificate document." />
        <div className="credential-grid">
          <a className="credential-card" href={`${baseUrl}assets/ExcelR_Data_Science_Certificate.pdf`} target="_blank" rel="noreferrer"><div className="credential-icon"><Award/></div><div className="credential-number">CREDENTIAL / 01</div><h3>Data Science Programme</h3><p>Certificate of Excellence · ExcelR</p><div className="credential-bottom"><span>17 AUG 2026</span><b>VIEW CERTIFICATE <ArrowUpRight size={14}/></b></div></a>
          <a className="credential-card credential-gold" href={`${baseUrl}assets/NASSCOM_Data_Science_Gold_Certificate.pdf`} target="_blank" rel="noreferrer"><div className="credential-icon"><Award/></div><div className="credential-number">CREDENTIAL / 02</div><h3>Masters Program in Data Science</h3><p>NASSCOM / FutureSkills Prime · Gold Category</p><div className="credential-bottom"><span>77% · 18 SEP 2026</span><b>VIEW CERTIFICATE <ArrowUpRight size={14}/></b></div></a>
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="container contact-wrap"><div className="contact-left"><span className="micro-label">06 / OPEN CHANNEL</span><h2>Let's make<br/><em>something useful.</em></h2><p>Interested in data, machine learning and practical AI projects? I'd be glad to connect.</p><a className="contact-email" href={links.email}>omkarmortale29@gmail.com <ArrowUpRight/></a></div><div className="contact-right"><div className="contact-card-top"><span>CONTACT CARD</span><span>OM / 2026</span></div><div className="contact-monogram">OM<span>.</span></div><h3>Omkar Mortale</h3><p>Machine Learning · Data Science · AI</p><div className="contact-details"><span><MapPin/> Pune, Maharashtra, India</span><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight/></a><a href={links.github} target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a><a href={links.resume} download><FileText/> Download resume <Download/></a></div></div></div></section>
    </main>
    <footer className="footer"><div className="container footer-inner"><a href="#home" className="wordmark"><span className="wordmark-icon">OM<span>.</span></span><span className="wordmark-name">OMKAR MORTALE</span></a><span>Designed around curiosity. Built with code.</span><span>© {new Date().getFullYear()} OM</span></div></footer>

    <AnimatePresence>{selected && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)}><motion.div className="case-modal" initial={{y:25,opacity:0,scale:.98}} animate={{y:0,opacity:1,scale:1}} exit={{y:20,opacity:0}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close case study"><X/></button><div className="modal-kicker">CASE STUDY / {selected.id} · {selected.category}</div><h2>{selected.title}</h2><p className="modal-summary">{selected.summary}</p><div className="case-block"><span>THE CHALLENGE</span><p>{selected.challenge}</p></div><div className="case-block"><span>APPROACH</span><ul>{selected.approach.map(item=><li key={item}>{item}</li>)}</ul></div><div className="case-block case-outcome"><span>OUTCOME / WHAT WAS BUILT</span><p>{selected.outcome}</p></div><div className="project-stack modal-stack">{selected.stack.map(s=><span key={s}>{s}</span>)}</div><div className="modal-actions"><a href={selected.github} target="_blank" rel="noreferrer"><Github size={16}/> Open GitHub <ArrowUpRight size={14}/></a>{selected.live&&<a href={selected.live} target="_blank" rel="noreferrer"><ExternalLink size={15}/> Live application <ArrowUpRight size={14}/></a>}</div></motion.div></motion.div>}</AnimatePresence>
  </div>;
}

function SectionHead({number,label,title,note}) { return <div className="section-head"><div className="section-kicker"><span>{number}</span><i/>{label}</div><h2>{title}</h2>{note&&<p>{note}</p>}</div>; }

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
