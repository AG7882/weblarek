import { Component } from "../base/Component.ts";
import { IEvents } from "../base/Events.ts";
import { ensureElement } from "../../utils/utils.ts";
import { settings } from "../../utils/constants.ts";
import { IBasketViewData } from "../../types/index.ts";

/*export interface IBasketViewData {
  items: HTMLElement[];
  total: number;
  disabled: boolean;
}*/

export class CartView extends Component<IBasketViewData> {
  protected listElement: HTMLElement;
  protected totalElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;

  constructor(
    protected events: IEvents,
    container: HTMLElement,
  ) {
    super(container);

    this.listElement = ensureElement<HTMLElement>(
      ".basket__list",
      this.container,
    );
    this.totalElement = ensureElement<HTMLElement>(
      ".basket__price",
      this.container,
    );
    this.buttonElement = ensureElement<HTMLButtonElement>(
      ".basket__button",
      this.container,
    );

    this.buttonElement.addEventListener("click", () => {
      this.events.emit("order:open");
    });
  }

  set items(items: HTMLElement[]) {
    this.listElement.replaceChildren(...items);
  }

  set total(value: number) {
    this.totalElement.textContent = `${value} ${settings.units}`;
  }

  set disabled(value: boolean) {
    this.buttonElement.disabled = value;
  }

  /*
  private getCartItems(): ICart[] {
    const items: ICart[] = [];
    const itemElements = Array.from(this.itemsContainer.querySelectorAll('.cart__item')) as HTMLElement[];

    itemElements.forEach(itemEl => {
      const productId = itemEl.dataset.productId;
      const quantityStr = itemEl.dataset.quantity;

      if (!productId || !quantityStr) return;

      const quantity = parseInt(quantityStr, 10);
      if (isNaN(quantity) || quantity <= 0) return;

      items.push({ id: productId, quantity });
    });

    return items;
  }

  clear(): void {
    this.itemsContainer.innerHTML = '';
    this.totalPriceElement.textContent = '0 ₽';
    this.checkoutButton.disabled = true;
  }*/
}
