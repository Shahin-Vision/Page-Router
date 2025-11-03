import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { ProductService } from "../../services/product-service";
import ProductList from "../../components/ProductList";
import GotoCartButton from "../../components/GotoCartbutton";

interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  category: string;
}

export default function CategoryPage() {
  const router = useRouter();
  const { categoryName } = router.query; // ✅ works in Pages Router

  const [products, setProducts] = useState<Product[]>([]);
  const [displayTitle, setDisplayTitle] = useState("");

  useEffect(() => {
    if (!categoryName) return;

    const fetchProducts = async () => {
      let apiCategory = decodeURIComponent(categoryName as string);
      let productsData: Product[] = [];

      try {
        if (apiCategory === "all-products") {
          productsData = await ProductService.getProducts();
          setDisplayTitle("All Products");
        } else {
          apiCategory = apiCategory.toLowerCase();

          if (apiCategory === "mens-clothing") {
            apiCategory = "men's clothing";
          } else if (apiCategory === "womens-clothing") {
            apiCategory = "women's clothing";
          } else {
            apiCategory = apiCategory.replace(/-/g, " ");
          }

          const data = await ProductService.getProductsByCategory(apiCategory);
          productsData = data;

          setDisplayTitle(
            apiCategory
              .split(" ")
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(" ")
          );
        }

        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching category products:", error);
      }
    };

    fetchProducts();
  }, [categoryName]);

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-end mb-3">
        <GotoCartButton />
      </div>

      <h2 className="text-center mb-4">{displayTitle}</h2>

      {products.length > 0 ? (
        <ProductList products={products} />
      ) : (
        <div className="text-center my-5 text-danger">
          <h5>No products found in this category.</h5>
        </div>
      )}
    </div>
  );
}
