import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import { Toaster } from '@/components/ui/toaster';

// Detecta automáticamente el basename para GitHub Pages
const getBasename = () => {
  if (typeof window !== 'undefined') {
    const path = window.location.pathname;
    // Si estamos en GitHub Pages (username.github.io/repo-name), usa el primer segmento
    const segments = path.split('/').filter(Boolean);
    if (segments.length > 0 && !window.location.hostname.includes('localhost')) {
      return `/${segments[0]}`;
    }
  }
  return '/';
};

function App() {
  const basename = getBasename();
  return (
    <Router basename={basename}>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Toaster />
    </Router>
  );
}

export default App;