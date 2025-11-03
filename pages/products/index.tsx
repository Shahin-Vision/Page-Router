"use client";

import { useEffect, useState, Suspense } from "react";
import { ProductService } from "../../services/product-service";
import ProductList from "../../components/ProductList";
import GotoCartButton from "../../components/GotoCartbutton";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await ProductService.getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();

    // Example: Reading cookies in client-side
    const tokenCookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("authToken="));
    console.log("Token:", tokenCookie?.split("=")[1]);

    // Example: Logging user agent (browser info)
    console.log("User-Agent:", navigator.userAgent);
  }, []);

  if (loading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-end mb-3">
        <GotoCartButton />
      </div>

      <h2 className="text-center mb-4">🛍️ All Products</h2>

      <Suspense fallback={<p>Loading products...</p>}>
        <ProductList products={products} />
      </Suspense>
    </div>
  );
}
