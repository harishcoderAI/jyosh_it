import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import Courses from './pages/Courses';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import InterviewQuestions from './pages/InterviewQuestions';
import './App.css';

function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <Chatbot />
    </>
  );
}

function AppRoutes() {
  const { authLoading } = useAuth();
  if (authLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1a1a2e' }}>
        <div style={{ textAlign: 'center', color: '#fff' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🎯</div>
          <p style={{ color: '#b0b8d1', fontSize: '1rem' }}>Loading JYOSH IT...</p>
        </div>
      </div>
    );
  }
  return (
    <Routes>
      <Route path="/login"    element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/"         element={<Layout><Home /></Layout>} />
      <Route path="/courses"  element={<Layout><Courses /></Layout>} />
      <Route path="/about"    element={<Layout><About /></Layout>} />
      <Route path="/contact"  element={<Layout><Contact /></Layout>} />
      <Route path="/interview-questions" element={<Layout><InterviewQuestions /></Layout>} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
