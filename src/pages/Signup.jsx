import React, { useState, useEffect } from "react";
import { user_signup } from "../services/api";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: ""
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!form.username || !form.email || !form.password) {
            setError("All fields are required.");
            return;
        }

        try {
            await user_signup(form);
            setSuccess("Signup successful.");
            setForm({
                username: "",
                email: "",
                password: ""
            });
        } catch (err) {
            setError("Signup failed. Please try again.");
        }
    }

    useEffect(() => {
        if (success) {
            navigate("/login");
        }
    }, [success, navigate]);

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>Create Account</h2>
                    <p>Join us and start shopping</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <input
                        className="auth-input"
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={form.username}
                        onChange={handleChange}
                    />

                    <input
                        className="auth-input"
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <input
                        className="auth-input"
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <button type="submit" className="auth-submit">Create Account</button>

                    {error && <p className="auth-error">{error}</p>}
                    {success && <p className="auth-success">{success}</p>}
                </form>

                <p className="auth-footer">Already have account? <Link to="/login">Login</Link></p>
            </div>
        </div>
    );
}

export default Signup;