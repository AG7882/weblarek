import { BaseForm } from "./BaseForm.ts";
import { IEvents } from "../base/Events.ts";
import { IOrderFormData, TPayment } from "../../types/index.ts";
import { ensureElement } from "../../utils/utils.ts";

export class OrderForm extends BaseForm<IOrderFormData> {
  protected cardButton: HTMLButtonElement;
  protected cashButton: HTMLButtonElement;
  protected addressInput: HTMLInputElement;

  constructor(events: IEvents, container: HTMLFormElement) {
    super(events, container);

    this.cardButton = ensureElement<HTMLButtonElement>(
      'button[name="card"]',
      this.container,
    );
    this.cashButton = ensureElement<HTMLButtonElement>(
      'button[name="cash"]',
      this.container,
    );
    this.addressInput = ensureElement<HTMLInputElement>(
      'input[name="address"]',
      this.container,
    );

    this.cardButton.addEventListener("click", () => {
      this.emitChange({ payment: "card" });
    });

    this.cashButton.addEventListener("click", () => {
      this.emitChange({ payment: "cash" });
    });
  }

  protected onTextInput(name: string, value: string): void {
    if (name === "address") {
      this.emitChange({ address: value });
    }
  }

  set payment(value: TPayment) {
    this.cardButton.classList.toggle("button_alt-active", value === "card");
    this.cashButton.classList.toggle("button_alt-active", value === "cash");
  }

  set address(value: string) {
    this.addressInput.value = value;
  }
}
