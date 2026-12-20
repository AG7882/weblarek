import { Component } from "../base/Component.ts";
import { ensureElement } from "../../utils/utils.ts";
import { settings } from "../../utils/constants.ts";
import { ICardActions, IBaseCardData } from "../../types/index.ts";

/*export interface ICardActions {
  onClick: (event: MouseEvent) => void;
}

export interface IBaseCardData {
  title: string;
  price: number | null;
}*/

export abstract class BaseProductCard<
  T extends IBaseCardData = IBaseCardData,
> extends Component<T> {
  protected titleElement: HTMLElement;
  protected priceElement: HTMLElement;

  constructor(container: HTMLElement) {
    super(container);

    this.titleElement = ensureElement<HTMLElement>(
      ".card__title",
      this.container,
    );
    this.priceElement = ensureElement<HTMLElement>(
      ".card__price",
      this.container,
    );
  }

  set title(value: string) {
    this.titleElement.textContent = value;
  }

  set price(value: number | null) {
    this.priceElement.textContent =
      value !== null ? `${value} ${settings.units}` : "Бесценно";
  }
}
