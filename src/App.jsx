import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { BagProvider } from './context/BagContext';
import CollectionPage from './pages/CollectionPage';
import HomePage from './pages/HomePage';
import VisitPage from './pages/VisitPage';

export default function App() {
  return (
    <BagProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/collection" element={<CollectionPage />} />
            <Route path="/visit" element={<VisitPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BagProvider>
  );
}
