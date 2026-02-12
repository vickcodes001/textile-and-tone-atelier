import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "./config";
import type { Product } from "../types/product";

export const addProductToFirestore = async (product: Product) => {
  const docRef = await addDoc(collection(db, "products"), product);
  return docRef.id;
};

export const deleteProductFromFirestore = async (id: string) => {
  await deleteDoc(doc(db, "products", id));
};

export const updateProductInFirestore = async (
  id: string,
  data: Partial<Product>,
) => {
  const docRef = doc(db, "products", id);
  await updateDoc(docRef, data);
};
