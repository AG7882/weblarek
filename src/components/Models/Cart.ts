import { IEvents } from '../base/Events.ts';
import { IProduct } from '../../types/index.ts';

export class Cart {
  private items: IProduct[];

  constructor(protected events: IEvents) {
    this.items = [];
  }

  getItems(): IProduct[] {
    return this.items;
  }

  addItem(product: IProduct): void {
    this.items.push(product);
    this.events.emit('cart:changed', { items: this.items });
  }

  removeItem(product: IProduct): void {
    this.items = this.items.filter((item) => item.id !== product.id);
    this.events.emit('cart:changed', { items: this.items });
  }

  clearCart(): void {
    this.items = [];
    this.events.emit('cart:changed', { items: this.items });
  }

  getTotalPrice(): number {
    return this.items.reduce((total, item) => total + (item.price || 0), 0);
  }

  getCartCount(): number {
    return this.items.length;
  }

  hasItem(id: string): boolean {
    return this.items.some((item) => item.id === id);
  }
}
