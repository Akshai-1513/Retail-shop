import React, { useEffect, useState } from "react";
import { fetch_products } from "../services/api";

function Home() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		async function loadProducts() {
			try {
				const data = await fetch_products();
				setProducts(data);
			} catch (err) {
				setError("Failed to load products.");
			} finally {
				setLoading(false);
			}
		}

		loadProducts();
	}, []);

	if (loading) {
		return (
			<div className="page-wrapper">
				<div className="loading-container">
					<div className="spinner"></div>
					<p className="loading-text">Loading products...</p>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="page-wrapper">
				<div className="error-container">
					<span className="error-icon">⚠️</span>
					<p className="error-text">{error}</p>
				</div>
			</div>
		);
	}

	return (
		<div className="page-wrapper">
			<div className="hero-section">
				<h1>Retail Clothing</h1>
				<p>Explore the fashions</p>
				<div className="hero-divider"></div>
			</div>

			<section className="products-section">
				<h2 className="section-title">All Products</h2>
				<div className="product-card">
					{products.map((product) => (
						<div className="product-item" key={product.id}>
							<div className="product-img-wrapper">
								<img src={product.image} alt={product.title} />
							</div>
							<div className="product-info">
								<span className="product-category">{product.category}</span>
								<h3 className="product-title">{product.title}</h3>
								<p className="product-description">{product.description}</p>
								<div className="product-footer">
									<span className="product-price">${product.price}</span>
									<button className="product-add-btn">
										<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
										Add
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</section>
		</div>
	);
}

export default Home;
