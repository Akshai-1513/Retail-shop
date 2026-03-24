import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar(){
    const navigate = useNavigate();
    const location = useLocation();
    const [token, setToken] = useState(localStorage.getItem("token"));

    useEffect(() => {
        setToken(localStorage.getItem("token"));
    }, [location.pathname]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        setToken(null);
        navigate("/login");
    };

    const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";

    return (
        <div className="nav-bar">
            <Link to="/" className="nav-logo">Retail Clothing</Link>

            <div className="nav-btn">
                <Link to="/" className={isActive("/")}>Home</Link>
                <Link to="/carts" className={isActive("/carts")}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                    Cart
                </Link>

                {!token ? (
                    <>
                        <Link to="/login" className={isActive("/login")}>Login</Link>
                        <Link to="/signup" className="nav-link nav-link-accent">Sign Up</Link>
                    </>
                ) : (
                    <button onClick={handleLogout} className="nav-logout-btn">Logout</button>
                )}
            </div>
        </div>
    );
}

export default Navbar;