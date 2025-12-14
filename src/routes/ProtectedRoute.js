import { Navigate, Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export const ProtectedRoute = ({ role }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  if (!token || (role && userRole !== role)) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div
      style={{
        display: 'flex',
        width: 'calc(100% - 300px)',
        marginLeft: '300px',
      }}
    >
      <Sidebar />
      <Outlet />
    </div>
  );
};
