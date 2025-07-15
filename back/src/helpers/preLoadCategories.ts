import { AppDataSource } from "../config/dataSource";
import { Category } from "../entities/Category";
import { CategoryRepository } from "../repositories/category.respository";

interface ICategory {
  id: number;
  name: string;
}

const categoriesToPreLoad: ICategory[] = [
  { id: 1, name: "Guitarras" },
  { id: 2, name: "Amplificadores" },
  { id: 3, name: "Bajos" },
];

export const preLoadCategories = async () => {
  const categories = await CategoryRepository.find();
  if (!categories.length)
    await AppDataSource.createQueryBuilder()
      .insert()
      .into(Category)
      .values(categoriesToPreLoad)
      .execute();
  console.log("Categories preloaded");
};
