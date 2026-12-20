import { BaseProductCard } from "./BaseProductCard.ts";
import { ensureElement } from "../../utils/utils.ts";
import { categoryMap, CDN_URL } from "../../utils/constants.ts";
import { ICardActions, ICatalogCardData } from "../../types/index.ts";

export class CatalogProductCard extends BaseProductCard<ICatalogCardData> {
  protected categoryElement: HTMLElement;
  protected imageElement: HTMLImageElement;

  constructor(container: HTMLElement, actions?: ICardActions) {
    super(container);

    this.categoryElement = ensureElement<HTMLElement>(
      ".card__category",
      this.container,
    );
    this.imageElement = ensureElement<HTMLImageElement>(
      ".card__image",
      this.container,
    );

    if (actions?.onClick) {
      this.container.addEventListener("click", actions.onClick);
    }
  }

  set category(value: string) {
    this.categoryElement.textContent = value;
    this.categoryElement.className = "card__category";
    //const modifier = categoryMap[value as keyof typeof categoryMap];
    const modifier = Object.prototype.hasOwnProperty.call(categoryMap, value)
      ? categoryMap[value as keyof typeof categoryMap]
      : categoryMap["другое"];
    //if (modifier) {
    this.categoryElement.classList.add(modifier);
    //}
  }

  set image(value: string) {
    this.setImage(
      this.imageElement,
      `${CDN_URL}${value}`,
      this.titleElement.textContent || "",
    );
  }
}
