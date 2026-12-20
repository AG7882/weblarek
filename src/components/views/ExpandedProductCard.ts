import { BaseProductCard } from "./BaseProductCard.ts";
import { ensureElement } from "../../utils/utils.ts";
import { categoryMap, CDN_URL } from "../../utils/constants.ts";
import { IPreviewCardData } from "../../types/index.ts";
import { IEvents } from "../base/Events.ts";

export class ExpandedProductCard extends BaseProductCard<IPreviewCardData> {
  protected categoryElement: HTMLElement;
  protected imageElement: HTMLImageElement;
  protected descriptionElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;

  constructor(
    protected events: IEvents,
    container: HTMLElement,
  ) {
    super(container);

    this.categoryElement = ensureElement<HTMLElement>(
      ".card__category",
      this.container,
    );
    this.imageElement = ensureElement<HTMLImageElement>(
      ".card__image",
      this.container,
    );
    this.descriptionElement = ensureElement<HTMLElement>(
      ".card__text",
      this.container,
    );
    this.buttonElement = ensureElement<HTMLButtonElement>(
      ".card__button",
      this.container,
    );

    this.buttonElement.addEventListener("click", () => {
      this.events.emit("card:action");
    });
    /*if (actions?.onClick) {
      this.buttonElement.addEventListener("click", actions.onClick);
    }*/
  }

  set category(value: string) {
    this.categoryElement.textContent = value;
    this.categoryElement.className = "card__category";
    const modifier = Object.prototype.hasOwnProperty.call(categoryMap, value)
      ? categoryMap[value as keyof typeof categoryMap]
      : categoryMap["другое"];

    this.categoryElement.classList.add(modifier);
    /* const modifier = categoryMap[value as keyof typeof categoryMap];
    if (modifier) {
      this.categoryElement.classList.add(modifier);
    }*/
  }

  set image(value: string) {
    this.setImage(
      this.imageElement,
      `${CDN_URL}${value}`,
      this.titleElement.textContent || "",
    );
  }

  set description(value: string) {
    this.descriptionElement.textContent = value;
  }

  set buttonText(value: string) {
    this.buttonElement.textContent = value;
  }

  set buttonDisabled(value: boolean) {
    this.buttonElement.disabled = value;
  }
}
