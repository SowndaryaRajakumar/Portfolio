// ============================================================
// METRO STATIONS — Sowndarya R Portfolio
// Each station has unique environment + content
// ============================================================

const STATIONS = [
  {
    id: 'home',
    num: '01',
    name: 'HOME',
    fullName: 'Central Station',
    emoji: '🏛️',
    color: '#d4643a',
    theme: 'station-home',
    keyShortcut: '1',
    description: 'Welcome Terminal',
    arrivalTime: '2 MIN',
  },
  {
    id: 'about',
    num: '02',
    name: 'ABOUT',
    fullName: 'Heritage Library',
    emoji: '📚',
    color: '#c4855a',
    theme: 'station-about',
    keyShortcut: '2',
    description: 'Personal Archives',
    arrivalTime: '4 MIN',
  },
  {
    id: 'skills',
    num: '03',
    name: 'SKILLS',
    fullName: 'Cyber Hub',
    emoji: '⚡',
    color: '#e8856a',
    theme: 'station-skills',
    keyShortcut: '3',
    description: 'Tech Stack Terminal',
    arrivalTime: '6 MIN',
  },
  {
    id: 'projects',
    num: '04',
    name: 'PROJECTS',
    fullName: 'Construction Yard',
    emoji: '🛠️',
    color: '#b87333',
    theme: 'station-projects',
    keyShortcut: '4',
    description: 'Build Zone',
    arrivalTime: '8 MIN',
  },
  {
    id: 'achievements',
    num: '05',
    name: 'ACHIEVEMENTS',
    fullName: 'Grand Museum',
    emoji: '🏆',
    color: '#e8a840',
    theme: 'station-achievements',
    keyShortcut: '5',
    description: 'Hall of Records',
    arrivalTime: '10 MIN',
  },
  {
    id: 'experience',
    num: '06',
    name: 'EXPERIENCE',
    fullName: 'Corporate Tower',
    emoji: '🏢',
    color: '#6b4035',
    theme: 'station-experience',
    keyShortcut: '6',
    description: 'Career Archives',
    arrivalTime: '12 MIN',
  },
  {
    id: 'contact',
    num: '07',
    name: 'CONTACT',
    fullName: 'Comms Tower',
    emoji: '📡',
    color: '#4a9e6e',
    theme: 'station-contact',
    keyShortcut: '7',
    description: 'Signal Station',
    arrivalTime: '14 MIN',
  }
];

// ── STATION HTML RENDERERS ── //

function renderHomeStation() {
  return `
  <div class="station station-home" id="station-home">
    <div class="station-bg-art">
      <div class="arch arch-main"></div>
      <div class="arch arch-inner"></div>
      <!-- Floating particles -->
      <div class="ambient-particles" id="homeParticles"></div>
    </div>
    <div class="station-platform">
      <div class="platform-tiles"></div>
      <div class="track-line"></div>
    </div>

    <div class="home-content">
      <div class="station-tag">🚇 SR METRO · LINE 1 · CENTRAL STATION</div>
      <h1 class="station-name-display">
        Sowndarya<br/><span>R</span>
        <span class="cursor-blink" style="color:var(--rose);animation:blink 1s infinite">_</span>
      </h1>
      <p class="station-sub">BE Computer Science · National Engineering College, Kovilpatti</p>
      <p class="station-sub" style="margin-top:-0.4rem;color:var(--text3);font-style:italic">
        Aspiring engineer building real-world software, exploring AI &amp; IoT 🚀
      </p>
      <div class="hero-badges">
        <span class="hb">⚡ Problem Solver</span>
        <span class="hb">🤖 AI Enthusiast</span>
        <span class="hb">🌐 Full-Stack Learner</span>
        <span class="hb">🏆 NASA Winner</span>
      </div>
      <div class="hero-stats">
        <div class="hs-item">
          <span class="hs-num" data-count="8.50" data-float>8.50</span>
          <span class="hs-label">CGPA</span>
        </div>
        <div class="hs-item">
          <span class="hs-num" data-count="3">0</span>
          <span class="hs-label">PROJECTS</span>
        </div>
        <div class="hs-item">
          <span class="hs-num" data-count="5">0</span>
          <span class="hs-label">NPTEL CERTS</span>
        </div>
        <div class="hs-item">
          <span class="hs-num" data-count="3">0</span>
          <span class="hs-label">AWARDS</span>
        </div>
      </div>
      <div class="hero-ctas">
        <button class="btn btn-primary" onclick="MetroNav.goTo(3)">View Projects →</button>
        <button class="btn btn-outline" onclick="MetroNav.goTo(6)">Contact Me ✉</button>
      </div>
    </div>

    <div class="route-glow"></div>
  </div>`;
}

function renderAboutStation() {
  return `
  <div class="station station-about" id="station-about">
    <div class="bookshelf-bg"></div>
    <div class="station-platform" style="height:70px">
      <div class="platform-tiles"></div>
      <div class="track-line"></div>
    </div>

    <div class="about-content">
      <div class="about-avatar-wrap">
        <div class="avatar-frame">
          <img src="assets/pic.jpeg" alt="Sowndarya R" style="width:100%;height:100%;object-fit:cover;object-position:center top;border-radius:50%" />
        </div>
        <div class="vintage-badge">CSE · 2024–2028</div>

        <div class="edu-mini">
          <h4 style="font-family:var(--ff-mono);font-size:0.65rem;letter-spacing:0.1em;color:var(--text3);margin-bottom:0.6rem;">EDUCATION TRACK</h4>
          <div class="edu-chip">🎓 BE CSE — NEC Kovilpatti</div>
          <div class="edu-chip">📊 HSC — 92.33%</div>
          <div class="edu-chip">📊 SSLC — 95%</div>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.4rem;width:100%;margin-top:0.5rem">
          <a href="mailto:sowndarya.141106@gmail.com" class="c-card" style="font-size:0.75rem;padding:0.5rem 0.8rem;border-radius:8px">
            <span>✉</span> sowndarya.141106@gmail.com
          </a>
          <a href="tel:+916374961547" class="c-card" style="font-size:0.75rem;padding:0.5rem 0.8rem;border-radius:8px">
            <span>📞</span> +91 6374961547
          </a>
          <span class="c-card" style="font-size:0.75rem;padding:0.5rem 0.8rem;border-radius:8px;text-decoration:none">
            <span>📍</span> Tuticorin, Tamil Nadu
          </span>
        </div>
      </div>

      <div class="about-text-wrap">
        <div style="font-family:var(--ff-mono);font-size:0.65rem;letter-spacing:0.15em;color:var(--rose);margin-bottom:0.4rem">MY STORY</div>
        <h2>Passionate about<br/><span style="color:var(--rose)">Code & Impact</span></h2>

        <div style="margin:0.8rem 0;font-size:0.85rem;color:var(--text2);line-height:1.7">
          <p>I'm <strong>Sowndarya R</strong>, a first-year BE Computer Science student at <strong>National Engineering College, Kovilpatti</strong>, maintaining a CGPA of <strong>8.50</strong>. My journey with technology started with curiosity — and quickly grew into a passion for building things that solve real problems.</p>
          <p style="margin-top:0.6rem">I love the intersection of ideas and engineering — mapping flood-prone areas, designing space habitats for NASA, or building AI-powered tools. Currently exploring <strong>Deep Learning, Cloud Computing, and IoT</strong>.</p>
        </div>

        <div class="about-facts">
          <div class="af-row"><span class="af-key">Languages</span><span class="af-val">Tamil, English</span></div>
          <div class="af-row"><span class="af-key">Degree</span><span class="af-val">BE CSE (2024–2028)</span></div>
          <div class="af-row"><span class="af-key">CGPA</span><span class="af-val">8.50 / 10</span></div>
          <div class="af-row"><span class="af-key">Status</span><span class="af-val" style="color:var(--green)">● Open to opportunities</span></div>
          <div class="af-row"><span class="af-key">Interests</span><span class="af-val">AI, IoT, Full-Stack</span></div>
        </div>

        <div style="margin-top:1rem">
          <h4 style="font-family:var(--ff-mono);font-size:0.65rem;letter-spacing:0.1em;color:var(--text3);margin-bottom:0.5rem">CORE STRENGTHS</h4>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap">
            <span class="hb" style="font-size:0.75rem">💬 Communication</span>
            <span class="hb" style="font-size:0.75rem">🎯 Leadership</span>
            <span class="hb" style="font-size:0.75rem">🧩 Problem Solving</span>
            <span class="hb" style="font-size:0.75rem">🤝 Teamwork</span>
          </div>
        </div>

        <div style="display:flex;gap:0.8rem;margin-top:1rem;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="MetroNav.goTo(6)">Say Hello →</button>
          <button class="btn btn-outline" onclick="MetroNav.goTo(2)">See My Skills</button>
        </div>
      </div>
    </div>

    <div class="route-glow"></div>
  </div>`;
}

function renderSkillsStation() {
  const groups = [
    { title:'PROGRAMMING LANGUAGES', skills:['C','C++','Java','JavaScript'] },
    { title:'WEB TECHNOLOGIES', skills:['HTML','CSS','React.js','Node.js','Express.js'] },
    { title:'DATABASES', skills:['MySQL','MongoDB'] },
    { title:'TOOLS & PLATFORMS', skills:['VS Code','Git','GitHub','Postman','Jenkins','Docker','Android Studio'] },
    { title:'SOFT SKILLS', skills:['Communication','Teamwork','Adaptability','Leadership'] }
  ];

  return `
  <div class="station station-skills" id="station-skills">
    <div class="cyber-grid-bg"></div>
    <div class="station-platform" style="height:60px">
      <div class="platform-tiles"></div>
      <div class="track-line"></div>
    </div>

    <div class="skills-content">
      <div style="text-align:center;margin-bottom:0.3rem">
        <div class="station-tag">⚡ CYBER HUB · TECH STACK</div>
        <h2 style="font-family:var(--ff-display);font-size:2rem;font-weight:800">Skills &amp; <span style="color:var(--rose)">Tools</span></h2>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;max-height:calc(100vh - 220px);overflow-y:auto" class="skills-inner">
        ${groups.map(group=>`
        <section style="margin-bottom:0.3rem">
          <h4 style="font-family:var(--ff-mono);font-size:0.65rem;letter-spacing:0.15em;color:var(--text3);margin-bottom:0.8rem">${group.title}</h4>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem">
            ${group.skills.map(skill=>`<span class="tool-tag">${skill}</span>`).join('')}
          </div>
        </section>`).join('')}
      </div>
    </div>

    <div class="route-glow"></div>
  </div>`;
}
function renderProjectsStation() {
  const projects = [
    {
      num:'03', icon:'🏥', title:'Community Care App',
      desc:'Built an application to connect communities and manage support requests.',
      period:'Nov 2026 - Present',
      tags:['Flutter','Dart','Python (FastAPI)','PostgreSQL','JWT Authentication','REST APIs'], award:null, featured:true
    },
    {
      num:'02', icon:'📅', title:'Hall Booking Management System',
      desc:'Developed a role-based application for hall reservations and booking management.',
      period:'July 2026 - September 2026',
      tags:['React.js','Tailwind CSS','Node.js','Express.js','MySQL','JWT'], award:null, featured:false
    },
    {
      num:'01', icon:'📦', title:'Consumables Management System',
      desc:'Developed an inventory system for stock tracking and consumables management.',
      period:'July 2026 - September 2026',
      tags:['React.js','JavaScript','HTML','CSS','Node.js','Express.js','MongoDB'], award:null, featured:false
    }
  ];

  return `
  <div class="station station-projects" id="station-projects">
    <div class="construction-bg"><div class="cb-stripe"></div></div>
    <div class="station-platform" style="height:60px">
      <div class="platform-tiles"></div>
      <div class="track-line"></div>
    </div>

    <div class="projects-content">
      <div class="station-tag" style="margin-bottom:0.5rem">🛠️ CONSTRUCTION YARD · BUILD ZONE</div>
      <h2>My <span>Projects</span></h2>

      <div class="proj-grid">
        ${projects.map(p=>`
        <div class="proj-card${p.featured?' featured':''}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem">
            <span class="pc-num">#${p.num}</span>
            ${p.featured?'<span class="ptag featured-tag">⭐ Featured</span>':''}
          </div>
          <div class="pc-icon">${p.icon}</div>
          <h3 class="pc-title">${p.title}</h3>
          <p class="pc-desc">${p.desc}</p>
          <div class="pc-period" style="font-family:var(--ff-mono);font-size:0.62rem;color:var(--text3);margin-bottom:0.65rem">${p.period}</div>
          <div class="pc-tags">${p.tags.map(t=>`<span class="ptag">${t}</span>`).join('')}</div>
          ${p.award?`<div class="pc-award">${p.award}</div>`:''}
        </div>`).join('')}
      </div>

      <div style="text-align:center;margin-top:1rem">
        <a href="https://github.com/SowndaryaRajakumar" target="_blank" class="btn btn-outline">See GitHub →</a>
      </div>
    </div>

    <div class="route-glow"></div>
  </div>`;
}

function renderAchievementsStation() {
  const achievements = [
    {
      medal:'🏆', title:'NASA Space Apps Challenge 2025',
      org:'National Aeronautics and Space Administration (NASA)',
      desc:'Recognized as a Local Winner and Global Nominee for the Space Habitat Layout Creator. Competed with teams from 160+ countries.',
      badge:'Local Winner & Global Nominee', badgeClass:'badge-gold'
    },
    {
      medal:'🥉', title:'Multi-Math Mind Competition',
      org:'Mathematics Competition — Intercollegiate',
      desc:'Secured 2nd Runner Up in competitive mathematics challenge, demonstrating strong analytical thinking, speed, and accuracy under pressure.',
      badge:'2nd Runner Up', badgeClass:'badge-silver'
    },
    {
      medal:'🗺️', title:'FOSSEE Geospatial Mapathon',
      org:'IIT Bombay — FOSSEE Initiative',
      desc:'Recognized as a Notable Participant for flood-prone area mapping. Project highlighted for technical accuracy and real-world impact potential.',
      badge:'Notable Participant', badgeClass:'badge-cyan'
    }
  ];

  const certs = [
    'Technical English for Engineers - 81%',
    'Introduction to IoT - 78%',
    'Introduction to IoT 4.0 - 79%',
    'Deep Learning - IIT Ropar - 66%',
    'IoT Using Python - 60%',
  ];
  const otherCerts = ['Infosys Springboard: HTML, CSS, JavaScript'];

  return `
  <div class="station station-achievements" id="station-achievements">
    <div class="museum-pillars">
      ${[80,120,100,140,90,130,110,95].map(h=>`<div class="pillar" style="height:${h}px"></div>`).join('')}
    </div>
    <div class="station-platform" style="height:60px">
      <div class="platform-tiles"></div>
      <div class="track-line"></div>
    </div>

    <div class="achievements-content">
      <div class="station-tag" style="margin-bottom:0.5rem">🏆 GRAND MUSEUM · HALL OF RECORDS</div>
      <h2>Achievements &amp; <span>Certifications</span></h2>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;max-height:calc(100vh - 220px);overflow-y:auto">
        <div>
          <h4 style="font-family:var(--ff-mono);font-size:0.65rem;letter-spacing:0.15em;color:var(--text3);margin-bottom:0.8rem">AWARDS & WINS</h4>
          <div class="ach-list">
            ${achievements.map(a=>`
            <div class="ach-card">
              <span class="ach-medal">${a.medal}</span>
              <div class="ach-info">
                <div class="ach-title">${a.title}</div>
                <div class="ach-org">${a.org}</div>
                <div class="ach-desc">${a.desc}</div>
              </div>
              <span class="ach-badge-label ${a.badgeClass}">${a.badge}</span>
            </div>`).join('')}
          </div>
        </div>

        <div>
          <h4 style="font-family:var(--ff-mono);font-size:0.65rem;letter-spacing:0.15em;color:var(--text3);margin-bottom:0.8rem">NPTEL CERTIFICATIONS</h4>
          <div class="cert-grid">
            ${certs.map(c=>`<div class="cert-chip">${c}</div>`).join('')}
          </div>
          <h4 style="font-family:var(--ff-mono);font-size:0.65rem;letter-spacing:0.15em;color:var(--text3);margin:1rem 0 0.6rem">OTHER CERTIFICATIONS</h4>
          <div class="cert-grid">
            ${otherCerts.map(c=>`<div class="cert-chip">${c}</div>`).join('')}
          </div>

          <div style="margin-top:1.5rem;padding:1rem;border-radius:12px;background:rgba(232,168,64,0.06);border:1px solid rgba(232,168,64,0.2)">
            <div style="font-family:var(--ff-mono);font-size:0.65rem;color:var(--amber);letter-spacing:0.1em;margin-bottom:0.5rem">🌟 HIGHLIGHT</div>
            <div style="font-size:0.85rem;color:var(--text2);line-height:1.6">
              NASA Space Apps Challenge 2025 — competed among teams from <strong>160+ countries</strong> worldwide. Our Space Habitat Layout Creator was recognized at both local and global levels.
            </div>
          </div>

          <div style="margin-top:1rem;padding:1rem;border-radius:12px;background:rgba(74,158,110,0.06);border:1px solid rgba(74,158,110,0.2)">
            <div style="font-family:var(--ff-mono);font-size:0.65rem;color:var(--green);letter-spacing:0.1em;margin-bottom:0.5rem">📜 CERTIFICATIONS TOTAL</div>
            <div style="font-size:2rem;font-family:var(--ff-display);font-weight:800;color:var(--green)">5</div>
            <div style="font-size:0.8rem;color:var(--text3)">NPTEL Certifications</div>
          </div>
        </div>
      </div>
    </div>

    <div class="route-glow"></div>
  </div>`;
}

function renderExperienceStation() {
  const items = [
    {
      role:'NASA Space Apps Challenge Participant',
      org:'National Aeronautics and Space Administration',
      period:'October 2025',
      desc:'Developed Space Habitat Layout Creator — an interactive design tool for optimal space habitats. Recognized as Local Winner and Global Nominee among 160+ countries.',
      tags:['JavaScript','Canvas API','Problem Solving']
    },
    {
      role:'FOSSEE Mapathon Contributor',
      org:'IIT Bombay — FOSSEE Initiative',
      period:'2025',
      desc:'Contributed geospatial mapping for flood-prone area identification using QGIS. Project highlighted as a Notable Participant for technical accuracy.',
      tags:['QGIS','GIS','Geospatial Analysis']
    },
    {
      role:'BE Computer Science Engineering Student',
      org:'National Engineering College, Kovilpatti',
      period:'2024 – Present',
      desc:'Maintaining CGPA of 8.50. Actively involved in hackathons, competitions, and self-driven projects in AI/ML, databases, and full-stack development.',
      tags:['Python','Java','C++','SQL','AI/ML']
    },
    {
      role:'Higher Secondary Education (HSC)',
      org:'Holycross Girls Higher Secondary School, Tamil Nadu',
      period:'Completed',
      desc:'Achieved 92.33% in HSC examinations. Strong foundation in Mathematics, Physics, Computer Science.',
      tags:['Mathematics','Computer Science']
    }
  ];

  return `
  <div class="station station-experience" id="station-experience">
    <div class="tower-bg"><div class="window-grid"></div></div>
    <div class="station-platform" style="height:60px">
      <div class="platform-tiles"></div>
      <div class="track-line"></div>
    </div>

    <div class="experience-content">
      <div class="station-tag" style="margin-bottom:0.5rem">🏢 CORPORATE TOWER · CAREER TRACK</div>
      <h2>Experience &amp; <span>Journey</span></h2>

      <div class="exp-timeline scrollable" style="max-height:calc(100vh - 220px)">
        ${items.map((item, i) => `
        <div class="exp-item">
          <div class="exp-dot-col">
            <div class="exp-dot"></div>
            ${i < items.length-1 ? '<div class="exp-connector"></div>' : ''}
          </div>
          <div class="exp-card">
            <div class="exp-role">${item.role}</div>
            <div class="exp-org">${item.org}</div>
            <div class="exp-period">${item.period}</div>
            <div class="exp-desc">${item.desc}</div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:0.5rem">
              ${item.tags.map(t=>`<span class="ptag">${t}</span>`).join('')}
            </div>
          </div>
        </div>`).join('')}
      </div>
    </div>

    <div class="route-glow"></div>
  </div>`;
}

function renderContactStation() {
  return `
  <div class="station station-contact" id="station-contact">
    <div class="signal-rings">
      <div class="signal-ring"></div>
      <div class="signal-ring"></div>
      <div class="signal-ring"></div>
    </div>
    <div class="station-platform" style="height:60px">
      <div class="platform-tiles"></div>
      <div class="track-line"></div>
    </div>

    <div class="contact-content">
      <div class="station-tag" style="margin-bottom:0.5rem">📡 COMMS TOWER · SIGNAL STATION</div>
      <h2>Get in <span>Touch</span></h2>
      <p>Open to internships, collaborations, hackathon teams, and interesting conversations about technology.</p>

      <div class="contact-grid">
        <a href="mailto:sowndarya.141106@gmail.com" class="c-card">
          <span class="c-icon">✉️</span>
          <div>
            <span class="c-label">EMAIL</span>
            <span class="c-val">sowndarya.141106@gmail.com</span>
          </div>
        </a>
        <a href="tel:+916374961547" class="c-card">
          <span class="c-icon">📞</span>
          <div>
            <span class="c-label">PHONE</span>
            <span class="c-val">+91 6374961547</span>
          </div>
        </a>
        <div class="c-card">
          <span class="c-icon">📍</span>
          <div>
            <span class="c-label">LOCATION</span>
            <span class="c-val">Tuticorin, Tamil Nadu, India</span>
          </div>
        </div>
        <div class="c-card">
          <span class="c-icon">🎓</span>
          <div>
            <span class="c-label">COLLEGE</span>
            <span class="c-val">NEC Kovilpatti</span>
          </div>
        </div>
      </div>

      <div class="social-row-contact">
        <a href="https://github.com/SowndaryaRajakumar" target="_blank" class="soc-btn">
          <span>⌥</span> GitHub
        </a>
        <a href="https://www.linkedin.com/in/sowndarya-r-426b43321/" target="_blank" class="soc-btn">
          <span>in</span> LinkedIn
        </a>
        <a href="https://leetcode.com/u/Sowndarya_Rajakumar/" target="_blank" class="soc-btn">
          <span>⚡</span> LeetCode
        </a>
      </div>

      <div style="margin-top:1.5rem;padding:1.2rem;border-radius:12px;background:rgba(74,158,110,0.06);border:1px solid rgba(74,158,110,0.2);text-align:left">
        <div style="font-family:var(--ff-mono);font-size:0.65rem;color:var(--green);letter-spacing:0.1em;margin-bottom:0.4rem">🟢 AVAILABILITY STATUS</div>
        <div style="font-size:0.85rem;color:var(--text2)">Currently <strong>open to internship opportunities</strong> in software development, AI/ML, and related fields. Response time: within 24 hours.</div>
      </div>

      <div style="margin-top:1rem">
        <button class="btn btn-primary" onclick="window.location.href='mailto:sowndarya.141106@gmail.com'">
          Send Message ✉
        </button>
      </div>
    </div>

    <div class="route-glow"></div>
  </div>`;
}

// Registry
const STATION_RENDERERS = {
  home:         renderHomeStation,
  about:        renderAboutStation,
  skills:       renderSkillsStation,
  projects:     renderProjectsStation,
  achievements: renderAchievementsStation,
  experience:   renderExperienceStation,
  contact:      renderContactStation,
};

window.STATIONS = STATIONS;
window.STATION_RENDERERS = STATION_RENDERERS;
