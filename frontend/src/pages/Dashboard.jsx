import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div style={{ padding: 24 }}>
      <h1>Hospital Management System</h1>
      <p>Welcome, {user.name} ({user.role})</p>
      <nav style={{ display: 'flex', gap: 12 }}>
        <Link to="/patients">Patients</Link>
      </nav>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
