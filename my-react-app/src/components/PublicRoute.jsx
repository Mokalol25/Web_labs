import { Navigate } from 'react-router-dom';

export default function PublicRoute({ children }) {
  const userEmail = localStorage.getItem('userEmail');

  if (userEmail) {
    return <Navigate to="/" replace />;
  }

  return children;
}