import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import NewComplaint from './pages/NewComplaint';
import NewRequest from './pages/NewRequest';
import NGOComplaints from './pages/NGOComplaints';
import NGORequests from './pages/NGORequests';
import GovEscalated from './pages/GovEscalated';

function AppRoutes() {
  const { user } = useAuth();
  return (
    <>
      {user && <Navbar />}
      <Routes>
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />

        <Route path="/dashboard" element={
          <PrivateRoute><Dashboard /></PrivateRoute>
        } />

        <Route path="/complaint/new" element={
          <PrivateRoute roles={['people']}><NewComplaint /></PrivateRoute>
        } />

        <Route path="/request/new" element={
          <PrivateRoute roles={['people']}><NewRequest /></PrivateRoute>
        } />

        <Route path="/ngo/complaints" element={
          <PrivateRoute roles={['ngo']}><NGOComplaints /></PrivateRoute>
        } />

        <Route path="/ngo/requests" element={
          <PrivateRoute roles={['ngo']}><NGORequests /></PrivateRoute>
        } />

        <Route path="/gov/escalated" element={
          <PrivateRoute roles={['government']}><GovEscalated /></PrivateRoute>
        } />

        <Route path="*" element={<Navigate to={user ? '/dashboard' : '/login'} />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
