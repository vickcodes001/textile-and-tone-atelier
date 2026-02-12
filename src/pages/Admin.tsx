import { useEffect, useState } from "react";
import type { Product, ProductCategory, ProductStatus } from "../types/product";
import { uploadImage } from "../utils/uploadImage";
import {
  addProductToFirestore,
  deleteProductFromFirestore,
  updateProductInFirestore,
} from "../firebase/products";
import { getProducts } from "../firebase/getProducts";

const AdminDashboard = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const fetchProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    const fetchData = async () => {
      const data = await getProducts();
      setProducts(data);
    };

    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    setLoading(true);

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const price = formData.get("price") as string;
    const phone = formData.get("phone") as string; // 🔥 keep as string
    const category = formData.get("category") as ProductCategory;
    const status = formData.get("status") as ProductStatus;
    const file = formData.get("image") as File;

    if (!file || file.size === 0) {
      alert("Please select an image");
      setLoading(false);
      return;
    }

    try {
      const imageUrl = await uploadImage(file);

      await addProductToFirestore({
        title,
        description,
        price,
        phone,
        category,
        status,
        imageUrl,
        createdAt: Date.now(),
      });

      alert("Product added successfully");

      form.reset();
      fetchProducts(); // 🔥 refresh list after adding
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }

    if (editingProduct) {
      // Update existing product
      await updateProductInFirestore(editingProduct.id!, {
        title,
        description,
        price,
        phone,
        category,
        status,
        ...(file ? { imageUrl: await uploadImage(file) } : {}), // only upload if new image
      });

      alert("Product updated successfully");
      setEditingProduct(null);
    } else {
      // Add new product (your existing code)
    }

    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    await deleteProductFromFirestore(id);
    fetchProducts(); // 🔥 refresh after delete
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
  };

  return (
    <div className="min-h-screen bg-stone-50 p-10">
      <h1 className="text-3xl mb-6 tracking-wide uppercase">Add Product</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <input
          name="title"
          placeholder="Title"
          required
          className="w-full p-3 border"
          defaultValue={editingProduct?.title}
        />

        <textarea
          name="description"
          placeholder="Description"
          required
          className="w-full p-3 border"
          defaultValue={editingProduct?.description}
        />

        <input
          name="price"
          type="text"
          placeholder="Price range"
          required
          className="w-full p-3 border"
          defaultValue={editingProduct?.price}
        />

        <input
          name="phone"
          type="text"
          placeholder="Contact"
          required
          className="w-full p-3 border"
          defaultValue={editingProduct?.phone}
        />

        <select
          name="category"
          required
          className="w-full p-3 border"
          defaultValue={editingProduct?.category}
        >
          <option value="crochet">Crochet</option>
          <option value="tie-dye">Tie and Dye</option>
          <option value="artwork">Artwork</option>
        </select>

        <select
          name="status"
          required
          className="w-full p-3 border"
          defaultValue={editingProduct?.status}
        >
          <option value="available">Available on pre-order</option>
          <option value="out_of_stock">Out of Stock</option>
          <option value="made_on_order">Made on Order</option>
        </select>

        <input
          name="image"
          type="file"
          accept="image/*"
          required
          className="w-full"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white px-6 py-3"
        >
          {loading ? "Uploading..." : "Add Product"}
        </button>
      </form>

      {/* Product List */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4 shadow-sm space-y-3">
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-full h-60 object-cover"
            />

            <h3 className="uppercase text-sm font-semibold">{product.title}</h3>

            <p className="text-sm">{product.price}</p>

            <p
              className={`text-xs font-semibold ${
                product.status === "available"
                  ? "text-green-600"
                  : product.status === "made_on_order"
                    ? "text-yellow-600"
                    : "text-red-600"
              }`}
            >
              {product.status.replace("_", " ").toUpperCase()}
            </p>

            <button
              onClick={() => handleDelete(product.id!)}
              className="bg-red-600 text-white px-4 py-2 text-sm"
            >
              Delete
            </button>

            <button
              onClick={() => handleEdit(product)}
              className="bg-blue-600 text-white px-4 py-2 text-sm"
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
