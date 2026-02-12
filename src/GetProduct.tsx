import { useEffect, useState } from "react";
import { getProducts } from "./firebase/getProducts";
import type { Product } from "./types/product";

function GetProduct() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 p-10">
      <h1 className="text-3xl tracking-widest uppercase mb-10 text-center">
        Textile and Tone Atelier
      </h1>

      {loading && <p className="text-center">Loading...</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-white shadow-sm p-4 space-y-4">
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-full h-80 object-cover"
            />

            <h2 className="text-lg uppercase tracking-wide">{product.title}</h2>

            <p className="text-sm text-gray-600">
              ₦{product.price.toLocaleString()}
            </p>

            <p className="text-xs uppercase tracking-wide">
              {product.status === "available" && "Available"}
              {product.status === "out_of_stock" && "Out of Stock"}
              {product.status === "made_on_order" && "Made on Order"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GetProduct;
