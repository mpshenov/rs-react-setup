import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { AboutPage } from './pages/AboutPage';
import { CharactersPage } from './pages/CharactersPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CharacterDetails } from './components/CharacterDetails';
import './App.css';

export const AppRoutes = () => (
  <Routes>
    <Route element={<RootLayout />}>
      <Route path="/" element={<Navigate to="/characters?page=1" replace />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/characters" element={<CharactersPage />}>
        <Route path=":id" element={<CharacterDetails />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);

export const App = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);
