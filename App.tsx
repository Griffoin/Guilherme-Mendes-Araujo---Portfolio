import React, { useEffect } from 'react';
import { Routes, Route, HashRouter, Link, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import CasesList from './pages/CasesList';
import CaseDetail from './pages/CaseDetail';
import Contact from './pages/Contact';
import { PROFILE } from './constants';

// Every route change starts at the top of the page.
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const Footer: React.FC = () => (
  <footer className="border-t border-ink/15">
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row gap-4 md:items-center justify-between text-sm text-muted">
      <p>© {new Date().getFullYear()} {PROFILE.fullName}, São Paulo</p>
      <ul className="flex gap-6">
        <li><a className="draw" href={`mailto:${PROFILE.email}`}>E-mail</a></li>
        <li><a className="draw" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a className="draw" href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
      </ul>
    </div>
  </footer>
);

const NotFound: React.FC = () => (
  <section className="max-w-6xl mx-auto px-6 md:px-10 py-28">
    <h1 className="text-4xl tracking-display mb-6">Página não encontrada</h1>
    <Link to="/" className="btn btn-solid">Voltar para o início</Link>
  </section>
);

const App: React.FC = () => (
  <HashRouter>
    <ScrollToTop />
    <div className="flex flex-col min-h-screen bg-paper text-ink">
      <Navbar />
      <main id="conteudo" tabIndex={-1} className="flex-grow outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/cases" element={<CasesList />} />
          <Route path="/cases/:slug" element={<CaseDetail />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  </HashRouter>
);

export default App;
