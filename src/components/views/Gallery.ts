import { Component } from "../base/Component.ts";
import { IGallery } from "../../types/index.ts";

export class Gallery extends Component<IGallery> {
  constructor(container: HTMLElement) {
    super(container);
  }

  set catalog(items: HTMLElement[]) {
    this.container.replaceChildren(...items);
  }
}
