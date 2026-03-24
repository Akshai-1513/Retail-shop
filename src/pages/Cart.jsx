import { useEffect, useState } from "react";
import { fetch_carts } from "../services/api";

function Cart(){
    const [carts, setCarts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadCarts(){
            try{
                const res = await fetch_carts();
                setCarts(res);
            }catch (err) {
				setError("Failed to load carts.");
			} finally {
				setLoading(false);
			}
        }
        loadCarts();
    }, []);

	if (loading) {
		return (
			<div className="cart-page">
				<div className="loading-container">
					<div className="spinner"></div>
					<p className="loading-text">Loading carts...</p>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="cart-page">
				<div className="error-container">
					<span className="error-icon">⚠️</span>
					<p className="error-text">{error}</p>
				</div>
			</div>
		);
	}

    return (
        <div className="cart-page">
			<h1 className="cart-page-title">Shopping Carts</h1>
			<div className="cart-list">
				{carts.map((cart) => (
					<div className="cart-card" key={cart.id}>
						<div className="cart-card-header">
							<span className="cart-card-id">Cart #{cart.id}</span>
							<span className="cart-badge">{cart.products.length} items</span>
						</div>
						<div className="cart-meta">
							<span className="cart-meta-item">User: <span>{cart.userId}</span></span>
							<span className="cart-meta-item">Date: <span>{new Date(cart.date).toLocaleDateString()}</span></span>
						</div>
						<p className="cart-products-label">Products</p>
						<div className="cart-products-list">
							{cart.products.map((p, idx) => (
								<span className="cart-product-chip" key={idx}>
									Product #{p.productId} <span className="qty">×{p.quantity}</span>
								</span>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
    );
}

export default Cart;