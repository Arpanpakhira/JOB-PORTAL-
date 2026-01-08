import { Link } from "react-router-dom";

const Homepage = () => {
  return (
    <div className="auth-page">
      <div className="auth-card text-center">
        <h3>India’s No.1 Career Platform</h3>
        <p className="text-muted mt-2">
          Search and manage your jobs with ease.
        </p>

        <div className="d-flex justify-content-center gap-3 mt-4">
          <Link to="/login" className="btn btn-dark">
            Login
          </Link>
          <Link to="/register" className="btn btn-outline-dark">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
