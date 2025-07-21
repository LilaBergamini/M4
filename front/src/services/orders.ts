"use server";

import { IOrder } from "@/types";
import axios from "axios";

const axiosApiBack = axios.create({
  baseURL: process.env.API_URL,
});

export const getOrders = async (
  userId: string,
  token: string
): Promise<IOrder[]> => {
  try {
    const endpoint = `orders/${userId}`;
    const res = await axiosApiBack.get(endpoint, {
      headers: {
        Authorization: token,
      },
    });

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

interface CreateOrderPayload {
  userId: string;
  products: number[];
}

export const createOrder = async (
  payload: CreateOrderPayload,
  token: string
): Promise<any> => {
  try {
    const res = await axiosApiBack.post("/orders", payload, {
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
    });

    return res.data;
  } catch (e) {
    if (e instanceof Error) {
      console.error("Error creating order:", e.message);
    }
    return null;
  }
};

