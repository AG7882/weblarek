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

export interface ICardActions {
  onClick: (event: MouseEvent) => void;
}

export interface IBaseCardData {
  title: string;
  price: number | null;
}

export interface IBasketViewData {
  items: HTMLElement[];
  total: number;
  disabled: boolean;
}

export interface IBasketCardData extends IBaseCardData {
  index: number;
}

export interface ICatalogCardData extends IBaseCardData {
  category: string;
  image: string;
}

export interface IContactsFormData {
  email: string;
  phone: string;
}

export interface IPreviewCardData extends IBaseCardData {
  category: string;
  image: string;
  description: string;
  buttonText: string;
  buttonDisabled: boolean;
}

export interface IOrderFormData {
  payment: TPayment;
  address: string;
}

export interface IOrderSuccessData {
  total: number;
}

export type ValidationErrors = Partial<Record<keyof IBuyer, string>>;
