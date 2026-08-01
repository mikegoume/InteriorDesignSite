import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProjectsPage from './pages/ProjectsPage';
import StudioPage from './pages/StudioPage';
import ProjectPage from './pages/ProjectPage';
import ComingSoon from './pages/ComingSoon';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProjectsPage />} />
        <Route path="/studio" element={<StudioPage />} />
        <Route path="/project/:slug" element={<ProjectPage />} />
        <Route path="*" element={<ComingSoon title="Δεν βρέθηκε" />} />
      </Routes>
    </BrowserRouter>
  );
}
