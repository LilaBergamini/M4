import { Request, Response } from "express";
import { getCategoriesServices } from "../services/categories.service";
import { catchedController } from "../utils/catchedController";

export const getCategories = catchedController(
  async (req: Request, res: Response) => {
    const categories = await getCategoriesServices();
    res.json(categories);
  }
);
