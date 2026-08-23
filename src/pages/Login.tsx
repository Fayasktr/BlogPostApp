import {Link,useNavigate} from "react-router-dom"
import './Styles/Auth.css';
import React,{useState} from "react";

export function Login() {
    // const [email, setEmail]=useState("");
    // const [pass, setPass]=useState("");
    const [error, setError]=useState("");
    const navigate=useNavigate();

    let handleSubmit= async(formData:FormData)=>{
        let email=formData.get("email");
        let password=formData.get("password")
        navigate("/blogs")
    }

  return (
    <>
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                <h1>Welcome Back</h1>
                <p>Login to continue to your account</p>
                </div>

                {error && <p className="error-message">{error}</p>}

                <form action={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    />
                </div>

                <div className="form-options">
                    <label className="remember">
                    <input type="checkbox" />
                    Remember me
                    </label>

                    {/* <Link to="#">Forgot password?</Link> */}
                </div>

                <button type="submit" className="auth-button" >
                    Login
                </button>
                </form>

                <div className="auth-footer">
                <p>
                    Don't have an account? <Link to="/signup">Sign Up</Link>
                </p>
                </div>
            </div>
        </div>
    </>
  )
}



export function SignUp() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Sign up to get started</p>
        </div>

        <form>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Create a password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
            />
          </div>

          <button type="submit" className="auth-button">
            Create Account
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

