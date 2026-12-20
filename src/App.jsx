import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom';
import { ArchiveProvider } from './Context/ArchiveContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import SermonDetailPage from './pages/SermonDetailPage';
import SeriesPage from './pages/SeriesPage';
import AdminPage from './pages/AdminPage';
import AboutPage from './pages/AboutPage';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<HomePage />} />
      <Route path="sermons/:id" element={<SermonDetailPage />} />
      <Route path="series" element={<SeriesPage />} />
      <Route path="admin" element={<AdminPage />} />
      <Route path="about" element={<AboutPage />} />
    </Route>
  )
);

export default function App() {
  return (
    <ArchiveProvider>
      <RouterProvider router={router} />
    </ArchiveProvider>
  );
}