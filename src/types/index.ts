export type ApiPostMethods = "POST" | "PUT" | "DELETE";

export type TPayment = "card" | "cash" | "";

export interface IApi {
  get<T extends object>(uri: string): Promise<T>;
  post<T extends object>(
    uri: string,
    data: object,
    method?: ApiPostMethods,
  ): Promise<T>;
}

export interface CatalogResponse {
  total: number;
  items: IProduct[];
}

export interface OrderPayload {
  id: string;
  total: number;
}

export interface IProduct {
  id: string;
  description: string;
  image: string;
  title: string;
  category: string;
  price: number | null;
}

export interface ICart {
  id: string;
  quantity: number;
}

export interface IBuyer {
  payment: TPayment;
  email: string;
  phone: string;
  address: string;
}

export interface IHeader {
  counter: number;
}

export interface IGallery {
  catalog: HTMLElement[];
}

export interface IOrderRequest extends IBuyer {
  total: number;
  items: string[];
}

export type ValidationErrors = Partial<Record<keyof IBuyer, string>>;
