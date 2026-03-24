import { Routes, Route   } from "react-router-dom";
import "./App.css";
import Navbar from "./Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Cart from "./pages/Cart";


function App() {
  return (
    <>
      <Navbar /> {/*  👈 Always visible */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/carts" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />}/>
      </Routes>
    </>
  );
}

export default App;