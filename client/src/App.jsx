import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import useAuth from './context/useAuth';
import ProtectedLayout from './components/ProtectedLayout';
import Applications from './pages/Applications';
import Dashboard from './pages/Dashboard';
import EditApplication from './pages/EditApplication';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Register from './pages/Register';

function HomeRedirect() {
  const { loading, token } = useAuth();
  if (loading) return <main><p>Loading your account...</p></main>;
  return <Navigate to={token ? '/dashboard' : '/login'} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/applications/new" element={<EditApplication />} />
            <Route path="/applications/:id/edit" element={<EditApplication />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="*" element={<HomeRedirect />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
