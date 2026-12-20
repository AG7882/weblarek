import { IEvents } from "../base/Events.ts";
import { IProduct } from "../../types/index.ts";

export class Catalog {
  private products: IProduct[] = [];
  private selectedProduct: IProduct | null = null;
  private events: IEvents;

  constructor(events: IEvents) {
    this.events = events;
  }

  /*on(eventName: string, callback: (data?: any) => void) {
    return this.events.on(eventName, callback);
  }

  emit(eventName: string, data?: any) {
    this.events.emit(eventName, data);
  }

  setProducts(products: IProduct[]): void {
    this.products = products;
    this.emit('catalog:changed', { products: this.products });
  }*/

  getProducts(): IProduct[] {
    return this.products;
  }

  setProducts(products: IProduct[]): void {
    this.products = products;
    this.events.emit("catalog:changed");
  }

  setSelectedProduct(product: IProduct): void {
    this.selectedProduct = product;
    this.events.emit("product:selected");
  }

  getProductById(id: string): IProduct | undefined {
    return this.products.find((item) => item.id === id);
  }

  /*setSelectedProduct(product: IProduct): void {
    this.selectedProduct = product;
    this.emit("product:selected", { product: this.selectedProduct });
  }*/

  getSelectedProduct(): IProduct | null {
    return this.selectedProduct;
  }
}
