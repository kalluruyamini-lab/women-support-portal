import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import ResourceList from './pages/ResourceList';
import ResourceDetails from './pages/ResourceDetails';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ResourceForm from './pages/ResourceForm';

export default function App() {
  return (
    <>
      <Navbar />
      <p className="emergency">In an emergency call <a href="tel:112">112</a></p>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resources" element={<ResourceList />} />
          <Route path="/resources/:id" element={<ResourceDetails />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/add" element={<ProtectedRoute><ResourceForm /></ProtectedRoute>} />
          <Route path="/admin/edit/:id" element={<ProtectedRoute><ResourceForm /></ProtectedRoute>} />
          <Route path="*" element={<h2>Page not found</h2>} />
        </Routes>
      </main>
    </>
  );
}
