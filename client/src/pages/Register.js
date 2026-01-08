import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import InputForm from "../components/shared/InputForm";

const Register = () => {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/v1/auth/register", {
        name,
        lastName,
        email,
        password,
      });

      if (data.success) {
        toast.success("Registration successful");
        navigate("/login");
      }
    } catch (error) {
      toast.error("Registration failed");
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h3 className="text-center mb-2">Create Account</h3>
        <p className="text-center text-muted mb-4">
          Register to continue
        </p>

        <InputForm
          labelText="Name"
          value={name}
          handleChange={(e) => setName(e.target.value)}
        />

        <InputForm
          labelText="Last Name"
          value={lastName}
          handleChange={(e) => setLastName(e.target.value)}
        />

        <InputForm
          labelText="Email"
          type="email"
          value={email}
          handleChange={(e) => setEmail(e.target.value)}
        />

        <InputForm
          labelText="Password"
          type="password"
          value={password}
          handleChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="btn btn-dark w-100 mt-3">
          Register
        </button>

        <p className="text-center mt-3">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
