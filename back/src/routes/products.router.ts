import { Router } from "express";
import {
  getProducts,
  getProductsById,
  getProductsByCategoryId,
} from "../controllers/product.controller";
import { getCategories } from "../controllers/categories.controller";

const router = Router();

router.get("/", getProducts);
router.get("/category/:categoryId", getProductsByCategoryId);
router.get("/categories", getCategories);
router.get("/:id", getProductsById);
export default router;
