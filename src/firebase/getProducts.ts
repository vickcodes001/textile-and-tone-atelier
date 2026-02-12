import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "./config";
import type { Product } from "../types/product";

export const getProducts = async (): Promise<Product[]> => {
  const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Product[];
};
