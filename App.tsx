import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import CVPage from './components/CVPage';
import ThesisPage from './components/ThesisPage';
import { FileText, BookOpen } from 'lucide-react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const NavBar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/90 backdrop-blur-sm border-b border-stone-200 sticky top-0 z-40">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div className="font-serif font-bold text-forest-800 text-lg">
          Wen-Ling Shen
        </div>
        <div className="flex gap-1 md:gap-4">
          <Link 
            to="/" 
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors text-sm font-medium
              ${isActive('/') ? 'bg-forest-100 text-forest-800' : 'text-stone-600 hover:bg-stone-100'}`}
          >
            <FileText size={18} />
            <span className="hidden md:inline">Curriculum Vitae</span>
            <span className="md:hidden">CV</span>
          </Link>
          <Link 
            to="/thesis" 
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors text-sm font-medium
              ${isActive('/thesis') ? 'bg-forest-100 text-forest-800' : 'text-stone-600 hover:bg-stone-100'}`}
          >
            <BookOpen size={18} />
            <span className="hidden md:inline">Master Thesis</span>
            <span className="md:hidden">Thesis</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-stone-50 text-stone-800 font-sans antialiased">
        <NavBar />
        <Routes>
          <Route path="/" element={<CVPage />} />
          <Route path="/thesis" element={<ThesisPage />} />
        </Routes>
        <footer className="bg-stone-900 text-stone-400 py-12 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Wen-Ling Shen. All rights reserved.</p>
          <p className="mt-2">Department of Forestry and Natural Resources, National Chiayi University.</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;