"use server";

import { ICategory, IProduct } from "@/types";
import axios from "axios";

const axiosApiBack = axios.create({
  baseURL: process.env.API_URL,
});

export const getProducts = async (
  categoryId?: string | undefined
): Promise<IProduct[]> => {
  try {
    const endpoint = categoryId
      ? `/products/category/${categoryId}`
      : `/products`;

    const res = await axiosApiBack.get(endpoint); 

    if (!res.data || !Array.isArray(res.data)) {
      console.warn("Invalid products data format", res.data);
      return [];
    }

    return res.data;
  } catch (e) {
    if (e instanceof Error) {
      console.warn("Error fetching products list", e?.message);
    }
    return [];
  }
};

export const getProductById = async (id: string): Promise<IProduct | null> => {
  try {
    const res = await axiosApiBack.get("/products/" + id);

    if (!res.data) {
      console.warn("Invalid product data format", res.data);
      return null;
    }

    return res.data;
  } catch (e) {
    if (e instanceof Error) {
      console.warn("Error fetching product", e?.message);
    }
    return null;
  }
};

export const getProductsByCategory = async (
  categoryId: string
): Promise<IProduct[]> => {
  try {
    const res = await axiosApiBack.get("/products/category/" + categoryId);

    if (!res.data || !Array.isArray(res.data)) {
      console.warn("Invalid products by category data format", res.data);
      return [];
    }

    return res.data;
  } catch (e) {
    if (e instanceof Error) {
      console.warn("Error fetching products by category", e?.message);
    }
    return [];
  }
};

export const getCategories = async (): Promise<ICategory[] | null> => {
  try {
    const res = await axiosApiBack.get("/products/categories");

    if (!res.data) {
      console.warn("Invalid category data format", res.data);
      return null;
    }

    return res.data;
  } catch (e) {
    if (e instanceof Error) {
      console.warn("Error fetching category", e?.message);
    }
    return null;
  }
};
