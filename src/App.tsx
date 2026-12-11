import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import Navbar from './components/Navbar.tsx';
import Footer from './components/Footer.tsx';
import Home from './pages/Home.tsx';
import ScrollToTop from './components/ScrollToTop.tsx';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { ENABLED_FEATURES } from './config';
import './App.css';

const AboutUs = lazy(() => import('./pages/AboutUs.tsx'));
const Achievements = lazy(() => import('./pages/Achievements.tsx'));
const Trainers = lazy(() => import('./pages/Trainers.tsx'));
const Contacts = lazy(() => import('./pages/Contacts.tsx'));

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Navbar />
        <div className="content">
          <Suspense fallback={<div className="route-fallback" aria-busy="true" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/o-nas" element={<AboutUs />} />
              {ENABLED_FEATURES.ACHIEVEMENTS && <Route path="/uspechy" element={<Achievements />} />}
              {ENABLED_FEATURES.TRAINERS && <Route path="/treneri" element={<Trainers />} />}
              {ENABLED_FEATURES.CONTACTS && <Route path="/kontakty" element={<Contacts />} />}
            </Routes>
          </Suspense>
        </div>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </div>
    </Router>
  );
}

export default App;
