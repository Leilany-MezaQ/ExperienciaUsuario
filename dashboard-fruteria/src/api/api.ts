import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3001"
});

// PRODUCTS
export const getProducts = () => api.get("/products");
export const createProduct = (data: any) => api.post("/products", data);
export const updateProduct = (id: number, data: any) =>
  api.patch(`/products/${id}`, data);
export const deleteProduct = (id: number) =>
  api.delete(`/products/${id}`);

// ENTRIES
export const createEntry = (data: any) => api.post("/entries", data);

// EXITS
export const createExit = (data: any) => api.post("/exits", data);
