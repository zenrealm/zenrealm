import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PagePlaceholder from './components/PagePlaceholder';
import Header from './components/Header';
import Footer from './components/Footer';
import ProfilePage from './pages/ProfilePage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/knowledge-archive" element={<PagePlaceholder title="Knowledge Archive" />} />
            <Route path="/holy-grail" element={<PagePlaceholder title="Holy Grail" />} />
            <Route path="/daily-guidance" element={<PagePlaceholder title="Daily Guidance" />} />
            <Route path="/community" element={<PagePlaceholder title="Community" />} />
            <Route path="/resources" element={<PagePlaceholder title="Resources" />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
