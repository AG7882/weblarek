import { Component } from "../base/Component.ts";
import { IEvents } from "../base/Events.ts";
import { ensureElement } from "../../utils/utils.ts";

export interface IFormState {
  valid: boolean;
  errors: string;
}

export abstract class BaseForm<T> extends Component<IFormState & T> {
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

    this.formElement.addEventListener("input", (event: Event) => {
      const target = event.target as HTMLInputElement;
      const field = target.name as keyof T;
      const value = target.value;
      this.onInputChange(field, value);
    });

    this.formElement.addEventListener("submit", (event: Event) => {
      event.preventDefault();
      this.events.emit(`${this.formElement.name}:submit`);
    });
  }

  protected onInputChange(field: keyof T, value: string): void {
    this.events.emit(`${this.formElement.name}:change`, {
      field,
      value,
    });
  }

  set valid(value: boolean) {
    this.submitButton.disabled = !value;
  }

  set errors(value: string) {
    this.errorsElement.textContent = value;
  }
}
