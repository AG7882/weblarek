import { ensureElement } from "../../utils/utils.ts";
import { Component } from "../base/Component.ts";
import { IEvents } from "../base/Events.ts";

export interface IModalData {
  content: HTMLElement;
}

export class Modal extends Component<IModalData> {
  protected closeButton: HTMLButtonElement;
  protected contentElement: HTMLElement;

  constructor(
    protected events: IEvents,
    container: HTMLElement,
  ) {
    super(container);

    this.closeButton = ensureElement<HTMLButtonElement>(
      ".modal__close",
      this.container,
    );
    this.contentElement = ensureElement<HTMLElement>(
      ".modal__content",
      this.container,
    );

    this.closeButton.addEventListener("click", this.close.bind(this));
    this.container.addEventListener("click", (event: MouseEvent) => {
      if (event.target === this.container) {
        this.close();
      }
    });
    this.contentElement.addEventListener("click", (event: MouseEvent) => {
      event.stopPropagation();
    });
  }

  set content(value: HTMLElement | null) {
    if (value) {
      this.contentElement.replaceChildren(value);
    } else {
      this.contentElement.replaceChildren();
    }
  }

  open(): void {
    this.container.classList.add("modal_active");
    document.addEventListener("keydown", this.handleEscape);
    this.events.emit("modal:open");
  }

  close(): void {
    this.container.classList.remove("modal_active");
    document.removeEventListener("keydown", this.handleEscape);
    this.content = null;
    this.events.emit("modal:close");
  }

  private handleEscape = (event: KeyboardEvent): void => {
    if (event.key === "Escape") {
      this.close();
    }
  };

  render(data?: Partial<IModalData>): HTMLElement {
    super.render(data);
    if (data?.content) {
      this.open();
    }
    return this.container;
  }
}
