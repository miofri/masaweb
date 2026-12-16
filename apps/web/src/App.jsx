import { useState, useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';

import SiteLayout from './components/SiteLayout.jsx';
import BootScreen from './components/BootScreen.jsx';

import Home from './pages/Home.jsx';
import Team from './pages/Team.jsx';
import Projects from './pages/Projects.jsx';
import NotFound from './pages/NotFound.jsx';

// Duration of the decorative startup sequence.
const BOOT_DURATION = 700;

const App = () => {
  const [isBooting, setIsBooting] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (!isBooting) return;

    const timer = setTimeout(() => {
      setIsBooting(false);
    }, BOOT_DURATION);

    // Clean up the timer if the component unmounts.
    return () => clearTimeout(timer);
  }, [isBooting]);

  if (isBooting) {
    return <BootScreen />;
  }

  return (
    <div className="page-enter">
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="team" element={<Team />} />
          <Route path="projects" element={<Projects />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
