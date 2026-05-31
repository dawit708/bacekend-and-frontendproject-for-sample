import { Link } from 'react-router-dom';
import './home.css';

export default function Home() {
  // Optional: get logged-in user from localStorage
  // const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Welcome to Abegarage</h1>
        <p>Your trusted garage management system</p>
      </header>

      <nav className="home-nav">
        <Link to="/login" className="nav-link">Login</Link>
        <Link to="/add-employee" className="nav-link">Add Employee</Link>
        {/* Add more links as needed */}
      </nav>

      <main className="home-main">
        <section className="hero">
          <h2>Manage Your Garage Efficiently</h2>
          <p>Track employees, vehicles, repairs, and more – all in one place.</p>
        </section>

        <section className="features">
          <div className="feature-card">
            <h3>Employee Management</h3>
            <p>Add, edit, and remove employees. Keep track of roles and contact info.</p>
          </div>
          <div className="feature-card">
            <h3>Vehicle Records</h3>
            <p>Maintain vehicle history, repairs, and customer details.</p>
          </div>
          <div className="feature-card">
            <h3>Service Scheduling</h3>
            <p>Plan and assign tasks to your team with ease.</p>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>&copy; 2025 Abegarage. All rights reserved.</p>
      </footer>
    </div>
  );
}