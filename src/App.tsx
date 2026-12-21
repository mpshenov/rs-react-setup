import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { AboutPage } from './pages/AboutPage';
import { CharactersPage } from './pages/CharactersPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<Navigate to="/characters?page=1" replace />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/characters" element={<CharactersPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
