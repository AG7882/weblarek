import "./scss/styles.scss";

import { EventEmitter } from "./components/base/Events.ts";
import { Api } from "./components/base/Api.ts";
import { ApiService } from "./components/api/ApiService.ts";
import { API_URL } from "./utils/constants.ts";
import { cloneTemplate, ensureElement } from "./utils/utils.ts";
import { IBuyer, IOrderRequest, IProduct } from "./types/index.ts";

import { Catalog } from "./components/Models/Catalog.ts";
import { Cart } from "./components/Models/Cart.ts";
import { Buyer } from "./components/Models/Buyer.ts";

import { Header } from "./components/views/Header.ts";
import { Gallery } from "./components/views/Gallery.ts";
import { Modal } from "./components/views/Modal.ts";
import { CatalogProductCard } from "./components/views/CatalogProductCard.ts";
import { ExpandedProductCard } from "./components/views/ExpandedProductCard.ts";
import { CartProductCard } from "./components/views/CartProductCard.ts";
import { CartView } from "./components/views/Cart.ts";
import { OrderForm } from "./components/views/OrderForm.ts";
import { ContactsForm } from "./components/views/ContactsForm.ts";
import { OrderSuccess } from "./components/views/OrderSuccess.ts";

const events = new EventEmitter();
const api = new Api(API_URL);
const apiService = new ApiService(api);

const catalogModel = new Catalog(events);
const cartModel = new Cart(events);
const buyerModel = new Buyer(events);

const cardCatalogTemplate = ensureElement<HTMLTemplateElement>("#card-catalog");
const cardPreviewTemplate = ensureElement<HTMLTemplateElement>("#card-preview");
const cardBasketTemplate = ensureElement<HTMLTemplateElement>("#card-basket");
const basketTemplate = ensureElement<HTMLTemplateElement>("#basket");
const orderTemplate = ensureElement<HTMLTemplateElement>("#order");
const contactsTemplate = ensureElement<HTMLTemplateElement>("#contacts");
const successTemplate = ensureElement<HTMLTemplateElement>("#success");

const header = new Header(events, ensureElement<HTMLElement>(".header"));
const gallery = new Gallery(ensureElement<HTMLElement>(".gallery"));
const modal = new Modal(ensureElement<HTMLElement>("#modal-container"));

const basketView = new CartView(
  events,
  cloneTemplate<HTMLElement>(basketTemplate),
);
const orderForm = new OrderForm(
  events,
  cloneTemplate<HTMLFormElement>(orderTemplate),
);
const contactsForm = new ContactsForm(
  events,
  cloneTemplate<HTMLFormElement>(contactsTemplate),
);
const orderSuccess = new OrderSuccess(
  events,
  cloneTemplate<HTMLElement>(successTemplate),
);
const previewCard = new ExpandedProductCard(
  events,
  cloneTemplate<HTMLElement>(cardPreviewTemplate),
);

events.on("catalog:changed", () => {
  const products = catalogModel.getProducts();
  const cards = products.map((product) => {
    const card = new CatalogProductCard(
      cloneTemplate<HTMLElement>(cardCatalogTemplate),
      {
        onClick: () => events.emit("card:select", { id: product.id }),
      },
    );
    return card.render({
      title: product.title,
      price: product.price,
      category: product.category,
      image: product.image,
    });
  });

  gallery.render({ catalog: cards });
});

events.on("card:action", () => {
  const product = catalogModel.getSelectedProduct();
  if (!product) return;

  if (cartModel.hasItem(product.id)) {
    cartModel.removeItem(product);
  } else {
    cartModel.addItem(product);
  }

  modal.close();
});

events.on("product:selected", () => {
  const product = catalogModel.getSelectedProduct();
  if (!product) return;

  const isInCart = cartModel.hasItem(product.id);
  const isAvailable = product.price !== null;

  modal.render({
    content: previewCard.render({
      title: product.title,
      price: product.price,
      category: product.category,
      image: product.image,
      description: product.description,
      buttonText: !isAvailable
        ? "Недоступно"
        : isInCart
          ? "Удалить из корзины"
          : "В корзину",
      buttonDisabled: !isAvailable,
    }),
  });
});

events.on("cart:changed", () => {
  const items = cartModel.getItems();
  const total = cartModel.getTotalPrice();

  header.render({ counter: cartModel.getCartCount() });

  const basketItems = items.map((item, index) => {
    const card = new CartProductCard(
      cloneTemplate<HTMLElement>(cardBasketTemplate),
      {
        onClick: () => events.emit("basket:remove", { id: item.id }),
      },
    );
    return card.render({
      index: index + 1,
      title: item.title,
      price: item.price,
    });
  });

  basketView.render({
    items: basketItems,
    total,
    disabled: items.length === 0,
  });
});

events.on("buyer:changed", () => {
  const buyerData = buyerModel.getData();
  const errors = buyerModel.validate();

  const orderErrors = [errors.payment, errors.address]
    .filter(Boolean)
    .join("; ");
  orderForm.render({
    payment: buyerData.payment,
    address: buyerData.address,
    valid: !errors.payment && !errors.address,
    errors: orderErrors,
  });

  const contactsErrors = [errors.email, errors.phone]
    .filter(Boolean)
    .join("; ");
  contactsForm.render({
    email: buyerData.email,
    phone: buyerData.phone,
    valid: !errors.email && !errors.phone,
    errors: contactsErrors,
  });
});

events.on<{ id: string }>("card:select", ({ id }) => {
  const product = catalogModel.getProductById(id);
  if (product) {
    catalogModel.setSelectedProduct(product);
  }
});

events.on<{ id: string }>("card:toggle", ({ id }) => {
  const product = catalogModel.getProductById(id);
  if (!product) return;

  if (cartModel.hasItem(product.id)) {
    cartModel.removeItem(product);
  } else {
    cartModel.addItem(product);
  }

  modal.close();
});

events.on<{ id: string }>("basket:remove", ({ id }) => {
  const product = catalogModel.getProductById(id);
  if (product) {
    cartModel.removeItem(product);
  }
});

events.on("basket:open", () => {
  basketView.render({
    disabled: cartModel.getCartCount() === 0,
  });
  modal.render({
    content: basketView.render(),
  });
});

events.on("order:open", () => {
  const buyerData = buyerModel.getData();
  const errors = buyerModel.validate();
  const orderErrors = [errors.payment, errors.address]
    .filter(Boolean)
    .join("; ");

  modal.render({
    content: orderForm.render({
      payment: buyerData.payment,
      address: buyerData.address,
      valid: !errors.payment && !errors.address,
      errors: orderErrors,
    }),
  });
});

events.on<{ field: keyof IBuyer; value: string }>(
  "order:change",
  ({ field, value }) => {
    buyerModel.saveData({ [field]: value });
  },
);

events.on("order:submit", () => {
  const buyerData = buyerModel.getData();
  const errors = buyerModel.validate();
  const contactsErrors = [errors.email, errors.phone]
    .filter(Boolean)
    .join("; ");

  modal.render({
    content: contactsForm.render({
      email: buyerData.email,
      phone: buyerData.phone,
      valid: !errors.email && !errors.phone,
      errors: contactsErrors,
    }),
  });
});

events.on<{ field: keyof IBuyer; value: string }>(
  "contacts:change",
  ({ field, value }) => {
    buyerModel.saveData({ [field]: value });
  },
);

events.on("contacts:submit", () => {
  const orderData: IOrderRequest = {
    ...buyerModel.getData(),
    total: cartModel.getTotalPrice(),
    items: cartModel.getItems().map((item: IProduct) => item.id),
  };

  apiService
    .sendOrder(orderData)
    .then((result) => {
      cartModel.clearCart();
      buyerModel.clearData();
      modal.render({
        content: orderSuccess.render({
          total: result.total,
        }),
      });
    })
    .catch((err) => {
      console.error("Ошибка при оформлении заказа:", err);
    });
});

events.on("success:close", () => {
  modal.close();
});

apiService
  .getProducts()
  .then((response) => {
    catalogModel.setProducts(response.items);
  })
  .catch((err) => {
    console.error("Ошибка загрузки:", err);
  });
