import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Courses.css';

const allCourses = [
  { icon: '⚡', title: 'JavaScript Full Stack', category: 'Full Stack', level: 'Beginner to Advanced', duration: '16 Weeks', price: '₹25,000', rating: 4.9, tag: 'Most Popular' },
  { icon: '☕', title: 'Java Full Stack', category: 'Full Stack', level: 'Beginner to Advanced', duration: '18 Weeks', price: '₹30,000', rating: 4.8, tag: 'In Demand' },
  { icon: '☁️', title: 'Cloud & DevOps', category: 'DevOps', level: 'Intermediate', duration: '14 Weeks', price: '₹25,000', rating: 4.7, tag: 'Trending' },
  { icon: '🤖', title: 'Data Science', category: 'Data Science', level: 'Beginner to Advanced', duration: '16 Weeks', price: '₹25,000', rating: 4.9, tag: 'High Salary' },
];

const categories = ['All', 'Full Stack', 'DevOps', 'Data Science'];

export default function Courses() {
  const [active, setActive] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = allCourses.filter((c) => {
    const matchCat = active === 'All' || c.category === active;
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="courses-page">
      <div className="courses-hero">
        <h1>Explore Our <span>Courses</span></h1>
        <p>Find the perfect course to advance your skills and career</p>
        <input
          className="courses-search"
          placeholder="🔍  Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="courses-body">
        <div className="courses-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="courses-count">{filtered.length} courses found</p>

        <div className="courses-grid-full">
          {filtered.map((c) => (
            <div className="course-card-full" key={c.title}>
              <div className="ccf-icon">{c.icon}</div>
              <div className="ccf-body">
                <div className="ccf-top">
                  <span className="ccf-category">{c.category}</span>
                  {c.tag && <span className="ccf-tag">{c.tag}</span>}
                </div>
                <h3>{c.title}</h3>
                <p className="ccf-level">{c.level}</p>
                <div className="ccf-meta">
                  <span>⏱ {c.duration}</span>
                  <span>⭐ {c.rating}</span>
                </div>
              </div>
              <div className="ccf-right">
                <span className="ccf-price">{c.price}</span>
                <Link to="/register" className="btn-enroll-full">Enroll Now</Link>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="no-results">No courses found. Try a different search.</div>
          )}
        </div>
      </div>
    </div>
  );
}
