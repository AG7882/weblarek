# Проектная работа "Веб-ларек"

Стек: HTML, SCSS, TS, Vite

Структура проекта:

- src/ — исходные файлы проекта
- src/components/ — папка с JS компонентами
- src/components/base/ — папка с базовым кодом

Важные файлы:

- index.html — HTML-файл главной страницы
- src/types/index.ts — файл с типами
- src/main.ts — точка входа приложения
- src/scss/styles.scss — корневой файл стилей
- src/utils/constants.ts — файл с константами
- src/utils/utils.ts — файл с утилитами

## Установка и запуск

Для установки и запуска проекта необходимо выполнить команды

```
npm install
npm run dev
```

или

```
yarn
yarn dev
```

## Сборка

```
npm run build
```

или

```
yarn build
```

# Интернет-магазин «Web-Larёk»

«Web-Larёk» — это интернет-магазин с товарами для веб-разработчиков, где пользователи могут просматривать товары, добавлять их в корзину и оформлять заказы. Сайт предоставляет удобный интерфейс с модальными окнами для просмотра деталей товаров, управления корзиной и выбора способа оплаты, обеспечивая полный цикл покупки с отправкой заказов на сервер.

## Архитектура приложения

Код приложения разделен на слои согласно парадигме MVP (Model-View-Presenter), которая обеспечивает четкое разделение ответственности между классами слоев Model и View. Каждый слой несет свой смысл и ответственность:

Model - слой данных, отвечает за хранение и изменение данных.  
View - слой представления, отвечает за отображение данных на странице.  
Presenter - презентер содержит основную логику приложения и отвечает за связь представления и данных.

Взаимодействие между классами обеспечивается использованием событийно-ориентированного подхода. Модели и Представления генерируют события при изменении данных или взаимодействии пользователя с приложением, а Презентер обрабатывает эти события используя методы как Моделей, так и Представлений.

### Базовый код

#### Класс Component

Является базовым классом для всех компонентов интерфейса.
Класс является дженериком и принимает в переменной `T` тип данных, которые могут быть переданы в метод `render` для отображения.

Конструктор:  
`constructor(container: HTMLElement)` - принимает ссылку на DOM элемент за отображение, которого он отвечает.

Поля класса:  
`container: HTMLElement` - поле для хранения корневого DOM элемента компонента.

Методы класса:  
`render(data?: Partial<T>): HTMLElement` - Главный метод класса. Он принимает данные, которые необходимо отобразить в интерфейсе, записывает эти данные в поля класса и возвращает ссылку на DOM-элемент. Предполагается, что в классах, которые будут наследоваться от `Component` будут реализованы сеттеры для полей с данными, которые будут вызываться в момент вызова `render` и записывать данные в необходимые DOM элементы.  
`setImage(element: HTMLImageElement, src: string, alt?: string): void` - утилитарный метод для модификации DOM-элементов `<img>`

#### Класс Api

Содержит в себе базовую логику отправки запросов.

Конструктор:  
`constructor(baseUrl: string, options: RequestInit = {})` - В конструктор передается базовый адрес сервера и опциональный объект с заголовками запросов.

Поля класса:  
`baseUrl: string` - базовый адрес сервера  
`options: RequestInit` - объект с заголовками, которые будут использованы для запросов.

Методы:  
`get(uri: string): Promise<object>` - выполняет GET запрос на переданный в параметрах ендпоинт и возвращает промис с объектом, которым ответил сервер  
`post(uri: string, data: object, method: ApiPostMethods = 'POST'): Promise<object>` - принимает объект с данными, которые будут переданы в JSON в теле запроса, и отправляет эти данные на ендпоинт переданный как параметр при вызове метода. По умолчанию выполняется `POST` запрос, но метод запроса может быть переопределен заданием третьего параметра при вызове.  
`handleResponse(response: Response): Promise<object>` - защищенный метод проверяющий ответ сервера на корректность и возвращающий объект с данными полученный от сервера или отклоненный промис, в случае некорректных данных.

#### Класс EventEmitter

Брокер событий реализует паттерн "Наблюдатель", позволяющий отправлять события и подписываться на события, происходящие в системе. Класс используется для связи слоя данных и представления.

Конструктор класса не принимает параметров.

Поля класса:  
`_events: Map<string | RegExp, Set<Function>>)` - хранит коллекцию подписок на события. Ключи коллекции - названия событий или регулярное выражение, значения - коллекция функций обработчиков, которые будут вызваны при срабатывании события.

Методы класса:  
`on<T extends object>(event: EventName, callback: (data: T) => void): void` - подписка на событие, принимает название события и функцию обработчик.  
`emit<T extends object>(event: string, data?: T): void` - инициализация события. При вызове события в метод передается название события и объект с данными, который будет использован как аргумент для вызова обработчика.  
`trigger<T extends object>(event: string, context?: Partial<T>): (data: T) => void` - возвращает функцию, при вызове которой инициализируется требуемое в параметрах событие с передачей в него данных из второго параметра.

### Данные

#### Интерфейс IProduct

Нужен для описания товара

Поля интерфейса:  
`id: string` - Id товара

`title: string` - отображаемое название

`image: string` - отображаемое изображение

`category: string` - отображаемый тип товара

`price: number | null` - цена товара

`description: string` - описание товара, отображаемое в всплывающем окне

#### Интерфейс IBuyer

Нужен для описания данных покупателя при оформлении заказа

Поля интерфейса:  
`payment: 'card' | 'cash' | '' ` - тип оплаты

`address: string` - адрес покупателя

`email: string` - почтовый адрес покупателя

`phone: string` - номер покупателя

### Модели данных

#### Класс Catalog

хранение товаров, которые можно купить в приложении

Поля класса:  
`products: IProduct[]` - хранит массив всех товаров

`selectedProduct: IProduct | null` - хранит товар, выбранный для подробного отображения

Методы класса:  
`setProducts(products: IProduct[]): void` - сохранение массива товаров полученного в параметрах метода.

`getProducts(): IProduct[]` - получение массива товаров из модели.

`getProductById(id: string): IProduct | null` - получение одного товара по его id.

`setSelectedProduct(product: IProduct): void` - сохранение товара для подробного отображения.

`getSelectedProduct(): IProduct | null` - получение товара для подробного отображения.

#### Класс Cart

хранение товаров, которые пользователь выбрал для покупки

Поля класса:  
`items: IProduct[]` - хранит массив товаров, выбранных покупателем для покупки.

Методы класса:  
`getItems(): IProduct[]` - получение массива товаров, которые находятся в корзине.

`addItem(product: IProduct): void` - добавление товара, который был получен в параметре, в массив корзины.

`removeItem(product: IProduct): void` - удаление товара, полученного в параметре из массива корзины.

`clearCart(): void` - очистка корзины.

`getTotalPrice(): number` - получение стоимости всех товаров в корзине.

`getItemCount(): number` - получение количества товаров в корзине.

`hasItem(id: string): boolean` - проверка наличия товара в корзине по его id, полученного в параметр метода.

#### Класс Buyer

данные покупателя, которые тот должен указать при оформлении заказа

Поля класса:  
`payment: TPayment ` - вид оплаты.

`address: string` - адреc.

`phone: string` - телефон.

`email: string` - email.

Методы класса:  
`saveData(payment?: TPayment, address?: string, phone?: string, email?: string): void` - Один общий метод сохранения данных в модели. Важно учесть, что должна быть реализована возможность сохранить только одно значение, например, только адрес или только телефон, не удалив при этом значения других полей, которые уже могут храниться в классе.

`getData(): IBuyer` - получение всех данных покупателя.

`clearData(): void` - очистка данных покупателя.

`validate(): ValidationError` - валидация данных. Обратите внимание, что правила валидации описаны в функциональных требованиях. Поле является валидным, если оно не пустое. Метод валидации должен давать возможность определить не только валидность каждого отдельного поля, но и предоставлять информацию об ошибке, связанной с проверкой конкретного значения.

### Слой коммуникации

#### Класс ApiService

Методы класса:

`` - делает get запрос на эндпоинт /product/ и возвращает объект, полученный от сервера, в котором находится массив товаров.

`` - делает post запрос на эндпоинт /order/ и передаёт в него данные, полученные в параметрах метода, а возвращает объект, подтверждающий покупку на определенную сумму.

### Слой view

#### Класс BaseForm

Базовый класс форм

Конструктор:  
`constructor(protected events: IEvents, container: HTMLFormElement)` - В конструктор передается DOM-элемент формы и брокер событий ивентов.

Поля класса:  
`submitButton: HTMLButtonElement` - кнопка отправки формы.  
`errorsElement: HTMLElement` - элемент ошибок валидации.
`formElement: HTMLFormElement` - элемент формы.

Методы:  
`onInputChange(field: keyof T, value: string): void` - отправка изменений полей формы  
`set valid(value: boolean)` - блокировка/разблокировка кнопки отправки формы.  
`set errors(value: string)` - Ввод текста ошибки

#### Класс BaseProductCard

Базовый класс форм

Конструктор:  
`constructor(container: HTMLElement)` - В конструктор передается DOM-элемент карточки товара.

Поля класса:  
`titleElement: HTMLElement` - элемент названия товара.  
`priceElement: HTMLElement` - элемент стоимости.

Методы:  
`set title(value: string)` - Задание названия товара  
`set price(value: number | null)` - задание стоимости.

#### Класс Cart

Конструктор:  
`constructor(protected events: IEvents, container: HTMLElement)` - В конструктор передается брокер событий ивентов и DOM-элемент карточки корзины.

Поля класса:  
`listElement: HTMLElement` - элемент списка товаров.  
`totalElement: HTMLElement` - элемент суммы стоимости.
`buttonElement: HTMLButtonElement` - кнопка оформить.

Методы:  
`set items(items: HTMLElement[])` - Задание массива товаров  
`set total(value: number)` - задание общей суммы стоимости.

#### Класс CartProductCard

Конструктор:  
`constructor(container: HTMLElement, actions?: ICardActions)` - В конструктор передается брокер событий ивентов и коллбэк действий для удаления.

Поля класса:  
`indexElement: HTMLElement` - элемент индекса в корзине.  
`deleteButton: HTMLButtonElement` - кнопка удаления.

Методы:  
`set index(value: number)` - Задание индекса в корзине

#### Класс CatalogProductCard

Конструктор:  
`constructor(container: HTMLElement, actions?: ICardActions)` - В конструктор передается брокер событий ивентов и коллбэк действий при клике.

Поля класса:  
`categoryElement: HTMLElement` - элемент категлории.  
`imageElement: HTMLImageElement` - элемент изображения.

Методы:  
`set category(value: string)` - Задание названия категории
`set image(value: string)` - Задание изображения

#### Класс ContactsForm

Конструктор:  
`constructor(events: IEvents, container: HTMLFormElement)` - В конструктор передается брокер событий ивентов и DOM-элемент формы контактов.

Поля класса:  
`emailInput: HTMLInputElement` - поле ввода почты.  
`phoneInput: HTMLInputElement` - поле ввода номера.

Методы:  
`set email(value: string)` - Задание почты
`set phone(value: string)` - Задание номера.

#### Класс ExpandedProductCard

Конструктор:  
`constructor(container: HTMLElement, actions?: ICardActions)` - В конструктор передается DOM-элемент карточки товара и коллбэк действий при клике.

Поля класса:  
`categoryElement: HTMLElement` - элемент категории товара.  
`imageElement: HTMLImageElement` - элемент изображения.
`descriptionElement: HTMLElement` - элемент описания товара.  
`buttonElement: HTMLButtonElement` - кнопка корзины.

Методы:  
`set category(value: string)` - Задание названия категории товара.
`set image(value: string)` - Задание изображения.
`set description(value: string)` - Задание описания товара.
`set buttonText(value: string)` - Задание текста кнопки.
`set buttonDisabled(value: boolean)` - блокировка/разблокировка кнопки.

#### Класс Gallery

Конструктор:  
`constructor(container: HTMLElement)` - В конструктор передается DOM-элемент контейнера галереи.

#### Класс Header

Конструктор:  
`constructor(protected events: IEvents, container: HTMLElement)` - В конструктор передается брокер событий ивентов и DOM-элемент шапки сайта.

Поля класса:  
`counterElement: HTMLElement` - элемент количества товара.  
`basketButton: HTMLButtonElement` - элемент кнопки открытия корзины.

Методы:  
`set counter(value: number)` - Задание счетчика товаров.

#### Класс Modal

Конструктор:  
`constructor(protected events: IEvents, container: HTMLElement)` - В конструктор передается брокер событий ивентов и DOM-элемент модального окна.

Поля класса:  
`closeButton: HTMLButtonElement` - элемент кнопки закрытия.  
`contentElement: HTMLElement` - контейнер размещения содержимого.

Методы:  
`set content(value: HTMLElement | null)` - Задание содержимого контейнера.
`open(): void` - открытие модального окна.
`close(): void` - закрытие модального окна.
`handleEscape = (event: KeyboardEvent): void` - обработка нажатия Esc.
`render(data?: Partial<IModalData>): HTMLElement` - обновление содержимого окна.

#### Класс Modal

Конструктор:  
`constructor(protected events: IEvents, container: HTMLElement)` - В конструктор передается брокер событий ивентов и DOM-элемент модального окна.

Поля класса:  
`closeButton: HTMLButtonElement` - элемент кнопки закрытия.  
`contentElement: HTMLElement` - контейнер размещения содержимого.

Методы:  
`set content(value: HTMLElement | null)` - Задание содержимого контейнера.
`open(): void` - открытие модального окна.
`close(): void` - закрытие модального окна.
`handleEscape = (event: KeyboardEvent): void` - обработка нажатия Esc.
`render(data?: Partial<IModalData>): HTMLElement` - обновление содержимого окна.

#### Класс OrderForm

Конструктор:  
`constructor(events: IEvents, container: HTMLFormElement)` - В конструктор передается брокер событий ивентов и DOM-элемент формы заказа.

Поля класса:  
`cardButton: HTMLButtonElement` - кнопка выбора оплаты онлайн.  
`cashButton: HTMLButtonElement` - кнопка выбора оплаты при получении.
`addressInput: HTMLInputElement` - поле ввода адреса.

Методы:  
`set payment(value: TPayment)` - переключение класса оплаты.
`set address(value: string)` - задание адреса.

#### Класс OrderSuccess

Конструктор:  
`constructor(protected events: IEvents, container: HTMLElement)` - В конструктор передается брокер событий ивентов и DOM-элемент сообщения об успешном заказе.

Поля класса:  
`descriptionElement: HTMLElement` - элемент текста описания.  
`closeButton: HTMLButtonElement` - кнопка закрытия окна.

Методы:  
`set total(value: number)` - задание суммы заказа.

### Презентер

#### Обработчики событий

`catalog:changed` - создание и заполнение карточками товаров.

`card:action` - заполнение карточками товаров.

`product:selected` - открытие карточки в модальном окне.

`cart:changed` - обновление корзины.

`buyer:changed` - обновление в окне оформления покупки.

`"card:select", ({ id })` - нахождение и выбор по id.

`"card:toggle", ({ id })` - удаление/добавление по id.

`"basketCard:action", ({ id })` - удаление по id..

`basket:open` - открытие корзины.

`order:open` - Открытие окна оформления.

`{ field: keyof IBuyer; value: string }  "order:change"` - Сохранение выбора способа оплаты.

`order:submit` - Переключение на форму контактов.

`{ field: keyof IBuyer; value: string }  "contacts:change"` - Сохранение выбора контактов.

`contacts:submit` - формирование заказа, очистка корзины, вывод окна успешного закказа.

`success:close` - закрытие окна успешного закказа.
