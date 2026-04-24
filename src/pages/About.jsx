import './About.css';

const team = [
  { name: 'Alex Turner', role: 'CEO & Founder', avatar: 'AT', bio: '15+ years in EdTech. Former Google engineer.' },
  { name: 'Priya Nair', role: 'Head of Curriculum', avatar: 'PN', bio: 'Ex-Microsoft. Passionate about making tech accessible.' },
  { name: 'James Lee', role: 'Lead Instructor', avatar: 'JL', bio: 'Full-stack expert with 200+ courses delivered.' },
  { name: 'Sofia Reyes', role: 'Community Manager', avatar: 'SR', bio: 'Builds thriving learner communities worldwide.' },
];

const milestones = [
  { year: '2018', event: 'DreamIt was founded with just 5 courses.' },
  { year: '2019', event: 'Reached 5,000 students across 20 countries.' },
  { year: '2021', event: 'Launched certification programs with industry partners.' },
  { year: '2023', event: 'Crossed 50,000 students and 200+ courses.' },
  { year: '2024', event: 'Launched AI-powered learning paths.' },
];

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <h1>About <span>DreamIt</span></h1>
        <p>We believe everyone deserves access to world-class education. Our mission is to make tech skills accessible, affordable, and career-ready.</p>
      </section>

      {/* Mission */}
      <section className="about-section">
        <div className="about-container">
          <div className="mission-grid">
            <div className="mission-text">
              <h2>Our <span>Mission</span></h2>
              <p>DreamIt was born from a simple idea — that quality tech education should not be a privilege. We partner with industry experts to deliver practical, job-ready courses that transform careers.</p>
              <p>From beginners to seasoned professionals, our platform adapts to your pace, your goals, and your dreams.</p>
              <div className="mission-stats">
                <div><strong>50K+</strong><span>Learners</span></div>
                <div><strong>95%</strong><span>Job Placement</span></div>
                <div><strong>4.9★</strong><span>Avg Rating</span></div>
              </div>
            </div>
            <div className="mission-visual">
              <div className="visual-box">
                <span>🎓</span>
                <h3>Learn. Build. Grow.</h3>
                <p>Hands-on projects, expert mentors, and a community that supports you every step of the way.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="about-section timeline-section">
        <div className="about-container">
          <div className="section-header">
            <h2>Our <span>Journey</span></h2>
            <p>From a small startup to a global learning platform</p>
          </div>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`} key={m.year}>
                <div className="timeline-content">
                  <span className="timeline-year">{m.year}</span>
                  <p>{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-section">
        <div className="about-container">
          <div className="section-header">
            <h2>Meet the <span>Team</span></h2>
            <p>The passionate people behind DreamIt</p>
          </div>
          <div className="team-grid">
            {team.map((t) => (
              <div className="team-card" key={t.name}>
                <div className="team-avatar">{t.avatar}</div>
                <h3>{t.name}</h3>
                <span className="team-role">{t.role}</span>
                <p>{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
