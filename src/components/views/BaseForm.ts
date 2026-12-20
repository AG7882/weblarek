import { Component } from "../base/Component.ts";
import { IEvents } from "../base/Events.ts";
import { ensureElement } from "../../utils/utils.ts";

export interface IFormState {
  valid: boolean;
  errors: string;
}

export abstract class BaseForm<T extends object> extends Component<
  IFormState & T
> {
  protected submitButton: HTMLButtonElement;
  protected errorsElement: HTMLElement;
  protected formElement: HTMLFormElement;

  constructor(
    protected events: IEvents,
    container: HTMLFormElement,
  ) {
    super(container);
    this.formElement = container;

    this.submitButton = ensureElement<HTMLButtonElement>(
      'button[type="submit"]',
      this.container,
    );
    this.errorsElement = ensureElement<HTMLElement>(
      ".form__errors",
      this.container,
    );

    this.formElement.addEventListener("input", ({ target }) => {
      if (target instanceof HTMLInputElement) {
        this.onTextInput(target.name, target.value);
      }
    });

    this.formElement.addEventListener("submit", (event: Event) => {
      event.preventDefault();
      this.events.emit(`${this.formElement.name}:submit`);
    });
  }

  protected abstract onTextInput(name: string, value: string): void;

  protected emitChange(changes: Partial<T>): void {
    this.events.emit(`${this.formElement.name}:change`, changes);
  }

  set valid(value: boolean) {
    this.submitButton.disabled = !value;
  }

  set errors(value: string) {
    this.errorsElement.textContent = value;
  }
}
