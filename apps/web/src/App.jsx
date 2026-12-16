import { Route, Routes } from 'react-router-dom';

import SiteLayout from './components/SiteLayout.jsx';
import Home from './pages/Home.jsx';
import Team from './pages/Team.jsx';
import Projects from './pages/Projects.jsx';
import NotFound from './pages/NotFound.jsx';

// Public routes live here. Add a new Route and page component when needed.
// SiteLayout wraps the pages so header, footer and accessibility behaviour
// remain consistent. Do not mount admin routes until authorization is ready.
export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="team" element={<Team />} />
        <Route path="projects" element={<Projects />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
