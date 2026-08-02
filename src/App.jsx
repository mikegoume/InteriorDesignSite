import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProjectsPage from './pages/ProjectsPage';
import StudioPage from './pages/StudioPage';
import ProjectPage from './pages/ProjectPage';
import ComingSoon from './pages/ComingSoon';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudioPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/project/:slug" element={<ProjectPage />} />
        <Route path="*" element={<ComingSoon title="Δεν βρέθηκε" />} />
      </Routes>
    </BrowserRouter>
  );
}
