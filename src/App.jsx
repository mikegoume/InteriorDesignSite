import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import ProjectsPage from './pages/ProjectsPage';
import StudioPage from './pages/StudioPage';
import ProjectPage from './pages/ProjectPage';
import NotFound from './pages/NotFound';
import DemoBadge from './components/DemoBadge';

// The studio homepage lives at "/"; "/studio" (and "/studio#contact" etc.) is kept as an
// alias so older links or a typed URL still land on it.
function StudioAlias() {
  const { hash } = useLocation();
  return <Navigate to={{ pathname: '/', hash }} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudioPage />} />
        <Route path="/studio" element={<StudioAlias />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/project/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <DemoBadge />
    </BrowserRouter>
  );
}
