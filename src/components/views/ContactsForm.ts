import { BaseForm } from "./BaseForm.ts";
import { IEvents } from "../base/Events.ts";
import { ensureElement } from "../../utils/utils.ts";
import { IContactsFormData } from "../../types/index.ts";

export class ContactsForm extends BaseForm<IContactsFormData> {
  protected emailInput: HTMLInputElement;
  protected phoneInput: HTMLInputElement;

  constructor(events: IEvents, container: HTMLFormElement) {
    super(events, container);

    this.emailInput = ensureElement<HTMLInputElement>(
      'input[name="email"]',
      this.container,
    );
    this.phoneInput = ensureElement<HTMLInputElement>(
      'input[name="phone"]',
      this.container,
    );
  }

  protected onTextInput(name: string, value: string): void {
    if (name === "email") {
      this.emitChange({ email: value });
    } else if (name === "phone") {
      this.emitChange({ phone: value });
    }
  }

  set email(value: string) {
    this.emailInput.value = value;
  }

  set phone(value: string) {
    this.phoneInput.value = value;
  }
}
