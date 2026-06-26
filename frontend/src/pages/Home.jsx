import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  if (user) {
    return (
      <div className="home">
        <h1>Welcome back, {user.username}! 👋</h1>
        <p>Go to your dashboard to manage tasks.</p>
        <div className="home-buttons">
          <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="home">
      <h1>Task Manager 📋</h1>
      <p>
        A full-stack task management application with authentication,<br />
        role-based access control, and a clean REST API.
      </p>
      <div className="home-buttons">
        <Link to="/register" className="btn btn-primary">Get Started</Link>
        <Link to="/login" className="btn btn-ghost">Sign In</Link>
      </div>
    </div>
  );
}
