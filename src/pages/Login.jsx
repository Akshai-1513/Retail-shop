import React, { useState } from "react";
import { auth_users } from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Login(){
  const navigate = useNavigate();
  const [ form, setForm ] = useState({
    username : "",
    password : ""
  });
  const [error, setError] = useState("");
  
  function handleChange(e){
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    
    if(!form.username || !form.password) {
      setError("All Fields Required");
      return;
    }

    try{
      const auth = await auth_users(form);
      localStorage.setItem("token", auth.token);
      console.log(auth);
      navigate('/');
      console.log(auth);
      
    }
    catch(err){
      console.error("Invalid User or Password");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Sign in to your account</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            className="auth-input"
            type="text"
            name="username"
            placeholder="Username"
            onChange={handleChange}
          />

          <input
            className="auth-input"
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button type="submit" className="auth-submit" onSubmit={handleSubmit}>Login</button>
          
          {error && <p className="auth-error">{error}</p>}
        </form>
        
        <p className="auth-footer">New User? <Link to="/signup">Sign Up</Link></p>
      </div>
    </div>
  );
}

export default Login;