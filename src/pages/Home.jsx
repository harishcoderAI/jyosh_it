import { Link } from 'react-router-dom';
import './Home.css';

const courses = [
  { icon: '⚡', title: 'JavaScript Full Stack', level: 'Beginner to Advanced', duration: '3 Months', price: '₹25,000', tag: 'Most Popular' },
  { icon: '☕', title: 'Java Full Stack', level: 'Beginner to Advanced', duration: '6 Months', price: '₹30,000', tag: 'In Demand' },
  { icon: '☁️', title: 'Cloud & DevOps', level: 'Intermediate', duration: '4 Months', price: '₹25,000', tag: 'Trending' },
  { icon: '🤖', title: 'Data Science', level: 'Beginner to Advanced', duration: '3 Months', price: '₹25,000', tag: 'High Salary' },
];

const features = [
  { icon: '🎓', title: 'Expert Instructors', desc: 'Learn from industry professionals with 10+ years of real-world experience.' },
  { icon: '📜', title: 'Certifications', desc: 'Earn recognized certificates to boost your career and LinkedIn profile.' },
  { icon: '💻', title: 'Hands-on Projects', desc: 'Build real projects that you can showcase in your portfolio.' },
  { icon: '🕐', title: 'Learn at Your Pace', desc: 'Lifetime access to course content. Learn whenever, wherever.' },
];

const testimonials = [
  { name: 'Ravi Kumar', role: 'Full Stack Developer', text: 'The JavaScript Full Stack course at JYOSH IT was a game changer. I built real projects and landed my first job within 2 months of completing the course.', avatar: 'RK', stars: 5 },
  { name: 'Sneha Reddy', role: 'Java Backend Developer', text: 'Java Full Stack training here is top-notch. The mentors explained every concept with real-world examples. I am now working at a product-based company!', avatar: 'SR', stars: 5 },
  { name: 'Arjun Mehta', role: 'DevOps Engineer', text: 'Cloud & DevOps course gave me hands-on experience with AWS and Docker. JYOSH IT truly prepares you for what companies actually need.', avatar: 'AM', stars: 5 },
  { name: 'Priya Nair', role: 'Data Scientist', text: 'I had zero coding background. After the Data Science course at JYOSH IT, I cracked interviews at 3 companies. The career guidance was exceptional.', avatar: 'PN', stars: 5 },
  { name: 'Karthik Sharma', role: 'Full Stack Engineer', text: 'Best decision of my life. The JavaScript Full Stack bootcamp is structured perfectly — from basics to deployment. Highly recommend JYOSH IT!', avatar: 'KS', stars: 5 },
  { name: 'Divya Lakshmi', role: 'Cloud Engineer', text: 'The Cloud & DevOps program is very practical. I got certified in AWS and got placed within 45 days. JYOSH IT keeps its promise!', avatar: 'DL', stars: 5 },
];

const steps = [
  { icon: '🔍', step: '01', title: 'Browse Courses', desc: 'Explore 200+ courses across tech, data, and cloud.' },
  { icon: '📝', step: '02', title: 'Enroll & Learn', desc: 'Start learning instantly with lifetime access.' },
  { icon: '🏆', step: '03', title: 'Get Certified', desc: 'Earn certificates recognized by top companies.' },
  { icon: '💼', step: '04', title: 'Land Your Job', desc: 'Join 95% of graduates who got hired within 3 months.' },
];

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
        </div>
        <div className="hero-content">
          <h1>Master the Skills <span>Companies Are Looking For</span></h1>
          <p className="hero-sub">From frontend to backend, along with modern AI-assisted development — designed to turn beginners into job-ready professionals.</p>
          <div className="hero-highlight">🎯 Learn. Build. Get Hired.</div>
          <p className="hero-support">At Jyosh Institute of Technology, we focus on practical learning, real-world projects, and career guidance to help you confidently step into the IT industry.</p>
          <div className="hero-btns">
            <Link to="/register" className="btn-primary-lg">Start Your Journey Today</Link>
            <Link to="/contact" className="btn-outline-lg">📅 Book a Free Demo Class</Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-visual">
            <div className="hv-ring" />
            <div className="hv-center">
              <span className="hv-emoji">🎯</span>
              <strong>Your Career</strong>
              <span>Starts Here</span>
            </div>
            <div className="hv-orbit hv-orbit-1"><div className="hv-dot">⚡</div></div>
            <div className="hv-orbit hv-orbit-2"><div className="hv-dot">☁️</div></div>
            <div className="hv-orbit hv-orbit-3"><div className="hv-dot">🤖</div></div>
            <div className="hv-orbit hv-orbit-4"><div className="hv-dot">☕</div></div>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="pain-section">
        <div className="section-container">
          <div className="pain-questions">
            {[
              { q: 'Are you worried about your job?', icon: '😟' },
              { q: 'Do you feel AI might replace you?', icon: '🤖' },
              { q: 'Do you want to stand out in the top 10% of the IT job market?', icon: '🏆' },
              { q: 'Do you think coding is difficult?', icon: '💭' },
            ].map((item) => (
              <div className="pain-card" key={item.q}>
                <span className="pain-icon">{item.icon}</span>
                <p>{item.q}</p>
              </div>
            ))}
          </div>
          <div className="pain-answer">
            <p className="pain-tagline">If you have questions like these, <strong>JYOSH IT</strong> is here for you.</p>
            <p>We are not just trainers — <strong>we are job makers.</strong></p>
            <p>We understand what today's companies are really looking for. We know how to build the skills you need to get hired and stay relevant.</p>
            <p>We are launching a brand-new institute designed to <strong>empower your future</strong> based on the current job market.</p>
            <p className="pain-mission">🎯 Your success is our mission. Getting you placed is our goal.</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="stats-container">
          {[['50K+', 'Students'], ['200+', 'Courses'], ['100+', 'Instructors'], ['95%', 'Job Placement']].map(([num, label]) => (
            <div className="stat-item" key={label}>
              <h3>{num}</h3>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Courses */}
      <section className="section">
        <div className="section-container">
          <div className="section-header">
            <h2>Popular <span>Courses</span></h2>
            <p>Explore our most loved courses by thousands of learners worldwide</p>
          </div>
          <div className="courses-grid">
            {courses.map((c) => (
              <div className="course-card" key={c.title}>
                {c.tag && <span className="course-tag">{c.tag}</span>}
                <div className="course-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p className="course-level">{c.level}</p>
                <div className="course-meta">
                  <span>⏱ {c.duration}</span>
                </div>
                <div className="course-footer">
                  <span className="course-price">{c.price}</span>
                  <Link to="/courses" className="btn-enroll">Enroll Now</Link>
                </div>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/courses" className="btn-primary-lg">View All Courses</Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section features-section">
        <div className="section-container">
          <div className="section-header">
            <h2>Why Choose <span>JYOSH IT?</span></h2>
            <p>Everything you need to succeed in your tech career</p>
          </div>
          <div className="features-grid">
            {features.map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section how-section">
        <div className="section-container">
          <div className="section-header">
            <h2>How It <span>Works</span></h2>
            <p>Your journey to a dream career in 4 simple steps</p>
          </div>
          <div className="steps-grid">
            {steps.map((s) => (
              <div className="step-card" key={s.step}>
                <div className="step-number">{s.step}</div>
                <div className="step-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bootcamp Banner */}
      <section className="bootcamp-section">
        <div className="bootcamp-container">
          <div className="bootcamp-badge">🚀 Now Launching</div>
          <h2>JavaScript Full Stack Development <span>Bootcamp</span></h2>
          <p className="bootcamp-sub">Live interactive sessions — Learn by building real-world projects, guided step-by-step by industry-focused mentors.</p>
          <div className="bootcamp-highlights">
            <div className="bh-item">✅ Frontend to Backend</div>
            <div className="bh-item">✅ Modern AI-Assisted Development</div>
            <div className="bh-item">✅ Real-World Projects</div>
            <div className="bh-item">✅ Career Guidance</div>
          </div>
          <p className="bootcamp-free">🎉 This complete Bootcamp is <strong>absolutely FREE</strong></p>
          <p className="bootcamp-seats">⏰ Limited seats available — enroll now and take the first step toward your IT career.</p>
          <div className="bootcamp-cta">
            <a href="tel:6301991472" className="btn-call">📞 Call to Enroll: 6301991472</a>
            <a href="https://wa.me/916301991472" target="_blank" rel="noreferrer" className="btn-whatsapp">💬 WhatsApp Us</a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="section-container">
          <div className="section-header">
            <h2>What Our <span>Students Say</span></h2>
            <p>Real stories from real learners</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div className="testimonial-card" key={t.name}>
                <div className="stars">{'★'.repeat(t.stars)}</div>
                <p>"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="avatar-circle">{t.avatar}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="cta-content">
          <h2>Don't Just Learn Coding. <br />Build Your Career with the Right Direction.</h2>
          <p>Limited seats available — enroll now and take the first step toward your IT career.</p>
          <a href="tel:6301991472" className="btn-white">📞 Enroll Free: 6301991472</a>
        </div>
      </section>
    </div>
  );
}
