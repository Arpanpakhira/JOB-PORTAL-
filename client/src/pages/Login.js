import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { hideLoading, showLoading } from "../redux/features/alertSlice";
import { toast } from "react-toastify";
import Spinner from "../components/shared/Spinner";
import InputForm from "../components/shared/InputForm";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.alerts);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(showLoading());
      const { data } = await axios.post("/api/v1/auth/login", {
        email,
        password,
      });

      dispatch(hideLoading());

      if (data.success) {
        localStorage.setItem("token", data.token);
        toast.success("Login successful");
        navigate("/dashboard");
      }
    } catch (error) {
      dispatch(hideLoading());
      toast.error("Invalid credentials");
    }
  };

  return (
    <>
      {loading && <Spinner overlay />}
      <div className="auth-page">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h3 className="text-center mb-2">Welcome Back</h3>
          <p className="text-center text-muted mb-4">
            Sign in to manage your jobs
          </p>

          <InputForm
            labelText="Email"
            type="email"
            value={email}
            handleChange={(e) => setEmail(e.target.value)}
            name="email"
          />

          <InputForm
            labelText="Password"
            type="password"
            value={password}
            handleChange={(e) => setPassword(e.target.value)}
            name="password"
          />

          <button type="submit" className="btn btn-dark w-100 mt-3">
            Login
          </button>

          <p className="text-center mt-3">
            New here? <Link to="/register">Create an account</Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default Login;
