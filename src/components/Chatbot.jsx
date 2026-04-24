import { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

const KB = [
  { keywords: ['course', 'courses', 'offer', 'available', 'list'],
    answer: 'We offer 4 courses:\n• ⚡ JavaScript Full Stack — ₹25,000\n• ☕ Java Full Stack — ₹30,000\n• ☁️ Cloud & DevOps — ₹25,000\n• 🤖 Data Science — ₹25,000' },

  { keywords: ['javascript', 'js', 'full stack', 'fullstack'],
    answer: '⚡ JavaScript Full Stack covers HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB. Duration: 16 weeks. Fee: ₹25,000.' },

  { keywords: ['java'],
    answer: '☕ Java Full Stack covers Core Java, Spring Boot, Hibernate, JPA, and Angular/React. Duration: 18 weeks. Fee: ₹30,000.' },

  { keywords: ['cloud', 'devops', 'aws', 'docker', 'kubernetes'],
    answer: '☁️ Cloud & DevOps covers AWS, Docker, Kubernetes, Terraform, and CI/CD pipelines. Duration: 14 weeks. Fee: ₹25,000.' },

  { keywords: ['data science', 'machine learning', 'ml', 'ai', 'python'],
    answer: '🤖 Data Science covers Python, Pandas, NumPy, Machine Learning, Deep Learning, and AI tools. Duration: 16 weeks. Fee: ₹25,000.' },

  { keywords: ['fee', 'fees', 'cost', 'price', 'pricing', 'rupees', 'inr', 'how much'],
    answer: 'Our course fees:\n• JavaScript Full Stack — ₹25,000\n• Java Full Stack — ₹30,000\n• Cloud & DevOps — ₹25,000\n• Data Science — ₹25,000\n\nThe JavaScript Full Stack Bootcamp is currently FREE! 🎉' },

  { keywords: ['free', 'bootcamp', 'no cost', 'zero'],
    answer: '🎉 Yes! We are currently offering a JavaScript Full Stack Bootcamp completely FREE of cost. Limited seats available. Call 6301991472 to enroll now!' },

  { keywords: ['duration', 'how long', 'weeks', 'months', 'time'],
    answer: 'Course durations:\n• JavaScript Full Stack — 16 weeks\n• Java Full Stack — 18 weeks\n• Cloud & DevOps — 14 weeks\n• Data Science — 16 weeks\nAll courses have live interactive sessions.' },

  { keywords: ['enroll', 'register', 'join', 'admission', 'sign up'],
    answer: 'To enroll:\n1. Call us at 📞 6301991472\n2. WhatsApp us at 6301991472\n3. Click "Start Your Journey Today" on the home page\n\nYou can also book a free demo class first!' },

  { keywords: ['demo', 'trial', 'free class', 'sample'],
    answer: '📅 Yes! We offer a FREE demo class before you enroll. Contact us at 6301991472 or click "Book a Free Demo Class" on the home page.' },

  { keywords: ['contact', 'phone', 'number', 'call', 'reach', 'whatsapp'],
    answer: '📞 Phone: 6301991472\n💬 WhatsApp: 6301991472\n\nWe are available Monday to Saturday, 9 AM – 7 PM.' },

  { keywords: ['placement', 'job', 'hire', 'career', 'placed', 'salary'],
    answer: '💼 95% of our graduates get placed within 3 months! We provide:\n• Resume building\n• Mock interviews\n• Job referrals\n• Career guidance\n\nWe are not just trainers — we are job makers!' },

  { keywords: ['certificate', 'certification', 'degree'],
    answer: '📜 Yes! You receive an industry-recognized certificate upon completing the course, which you can add to your LinkedIn profile and resume.' },

  { keywords: ['online', 'offline', 'mode', 'live', 'class'],
    answer: '💻 All our courses are conducted via live interactive online sessions. You get lifetime access to recorded sessions as well.' },

  { keywords: ['beginner', 'no experience', 'fresher', 'new', 'start', 'zero'],
    answer: '✅ Absolutely! All our courses are designed for beginners with zero prior experience. We start from the basics and take you to job-ready level.' },

  { keywords: ['interview', 'interview questions', 'preparation'],
    answer: '🎯 We have a dedicated Interview Questions section on our website with Beginner, Intermediate, and Senior level questions for all courses. Login to unlock all levels!' },

  { keywords: ['jyosh', 'institute', 'about', 'who', 'company'],
    answer: '🏫 JYOSH IT (Jyosh Institute of Technology) is a brand-new institute focused on practical learning, real-world projects, and career guidance to help you step into the IT industry confidently.' },

  { keywords: ['project', 'projects', 'practical', 'hands on', 'hands-on'],
    answer: '🛠️ Yes! Every course includes real-world projects that you can showcase in your portfolio. We believe in learning by building.' },

  { keywords: ['mentor', 'instructor', 'teacher', 'trainer'],
    answer: '👨‍🏫 Our mentors are industry professionals with 10+ years of real-world experience. They guide you step-by-step through every concept and project.' },

  { keywords: ['hi', 'hello', 'hey', 'hii', 'helo'],
    answer: '👋 Hello! Welcome to JYOSH IT. I am here to help you with any queries about our courses, fees, enrollment, or anything else. How can I assist you?' },

  { keywords: ['thank', 'thanks', 'thank you'],
    answer: '😊 You are welcome! Feel free to ask anything else. We are here to help you build your IT career!' },
];

const SUGGESTIONS = [
  'What courses do you offer?',
  'Is there a free bootcamp?',
  'How to enroll?',
  'What are the fees?',
  'Do you offer job placement?',
];

function getAnswer(input) {
  const text = input.toLowerCase();
  for (const entry of KB) {
    if (entry.keywords.some((k) => text.includes(k))) {
      return entry.answer;
    }
  }
  return "🤔 I'm not sure about that. For detailed queries, please contact us directly:\n📞 6301991472\n💬 WhatsApp: 6301991472\n\nOr ask me about our courses, fees, enrollment, or placement!";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: '👋 Hi! I am JYOSH IT Assistant. How can I help you today?\n\nYou can ask me about courses, fees, enrollment, placement, and more!' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const send = (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    setMessages((prev) => [...prev, { from: 'user', text: msg }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [...prev, { from: 'bot', text: getAnswer(msg) }]);
    }, 700);
  };

  return (
    <>
      {/* Floating Button */}
      <button className={`cb-fab ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label="Chat">
        {open ? '✕' : '💬'}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="cb-window">
          <div className="cb-header">
            <div className="cb-header-avatar">🤖</div>
            <div>
              <strong>JYOSH IT Assistant</strong>
              <span>Online • Ask me anything</span>
            </div>
            <button className="cb-close" onClick={() => setOpen(false)}>✕</button>
          </div>

          <div className="cb-messages">
            {messages.map((m, i) => (
              <div key={i} className={`cb-msg ${m.from}`}>
                {m.from === 'bot' && <div className="cb-avatar">🤖</div>}
                <div className="cb-bubble">{m.text}</div>
              </div>
            ))}
            {typing && (
              <div className="cb-msg bot">
                <div className="cb-avatar">🤖</div>
                <div className="cb-bubble cb-typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          <div className="cb-suggestions">
            {SUGGESTIONS.map((s) => (
              <button key={s} className="cb-suggestion" onClick={() => send(s)}>{s}</button>
            ))}
          </div>

          <div className="cb-input-row">
            <input
              className="cb-input"
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
            />
            <button className="cb-send" onClick={() => send()}>➤</button>
          </div>
        </div>
      )}
    </>
  );
}
