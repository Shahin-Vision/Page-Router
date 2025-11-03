import { ServiceBase } from "./service-base";

export class ProductService extends ServiceBase {

  static async getProducts() {
    const resp = await fetch(this.getUrl("/products"));
    if (!resp.ok) throw new Error("Failed to fetch products");
    return await resp.json();
  }

 
  static async getProductById(id: number) {
    const resp = await fetch(this.getUrl(`/products/${id}`));
    if (!resp.ok) throw new Error(`Failed to fetch product with ID ${id}`);
    return await resp.json();
  }

 
  static async getProductsByCategory(category: string) {
   
    const apiCategory = category.toLowerCase().trim();
    const resp = await fetch(this.getUrl(`/products/category/${encodeURIComponent(apiCategory)}`));

    if (!resp.ok) {
      console.error("Category fetch failed:", resp.statusText);
      return [];
    }

    return await resp.json();
  }
}