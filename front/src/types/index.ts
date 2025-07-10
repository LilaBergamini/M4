export default interface ICategory {
  id: number;
  name: string;
  // products?: IProduct[];
}

interface IOrder {
  id: number;
  status: string;
  date: Date;
  user: IUser;
  // products: IProduct[];
}

export interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  categoryId: number;
  category: ICategory;
}

enum eRole {
  ADMIN = "admin",
  USER = "user",
}
interface IUser {
  id: number;
  name: string;
  email: string;
  address: string;
  phone: string;
  role: eRole;
  orders: IOrder[];
}
export type Params = { slug: string[] };
// type SearchParams = { [key: string]: string | string[] | undefined };

//TODO: LLEVAR AL SERVICIO DE FETCH CUANDO LO IMPLEMENTEMOS
export default interface CreateOrderDto {
  //POST
  userId: number;
  products: number[];
}

export default interface LoginUserDto {
  //POST
  email: string;
  password: string;
}

export default interface RegisterUserDto {
  //POST
  name: string;
  email: string;
  password: string;
  address: string;
  phone: string;
}
