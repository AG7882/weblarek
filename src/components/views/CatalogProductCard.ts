import { BaseProductCard, IBaseCardData, ICardActions } from './BaseProductCard.ts';
import { ensureElement } from '../../utils/utils.ts';
import { categoryMap, CDN_URL } from '../../utils/constants.ts';

export interface ICatalogCardData extends IBaseCardData {
  category: string;
  image: string;
}

export class CatalogProductCard extends BaseProductCard<ICatalogCardData> {
  protected categoryElement: HTMLElement;
  protected imageElement: HTMLImageElement;

  constructor(container: HTMLElement, actions?: ICardActions) {
    super(container);

    this.categoryElement = ensureElement<HTMLElement>('.card__category', this.container);
    this.imageElement = ensureElement<HTMLImageElement>('.card__image', this.container);

    if (actions?.onClick) {
      this.container.addEventListener('click', actions.onClick);
    }
  }

  set category(value: string) {
    this.categoryElement.textContent = value;
    this.categoryElement.className = 'card__category';
    const modifier = categoryMap[value as keyof typeof categoryMap];
    if (modifier) {
      this.categoryElement.classList.add(modifier);
    }
  }

  set image(value: string) {
    this.setImage(this.imageElement, `${CDN_URL}${value}`, this.titleElement.textContent || '');
  }
}
