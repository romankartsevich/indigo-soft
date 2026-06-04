## About

Список пользователей (DummyJSON) с фильтром по роли, редактированием в диалоге и переиспользуемыми form controls (CVA).

## Реализация

Задание выполнено на **Angular 21+** в актуальном стиле: **standalone**-компоненты, **OnPush**, **signals** для UI-состояния, **reactive forms**.

### Архитектура

- **`UsersApiService`** — HTTP-слой (DummyJSON).
- **`UsersFacadeService`** — оркестрация и маппинг DTO ↔ domain (`User`, `UserRole`).
- **`UsersStoreService`** — состояние списка (signals: users, loading, updating).

Список можно было держать прямо в `UserList`, но для тестового и дальнейшего роста приложения вынес состояние в store, а доступ к данным — через **facade**. Так проще подключать другие экраны, кэш и единую точку маппинга API без привязки к конкретному компоненту.

**`UserRole`** вынесен в enum: на реальных проектах роли часто приходят отдельным справочником (dictionary API), а в ответе пользователя — только код роли. Facade нормализует строки API (`admin` / `moderator` / `user`) в доменную модель и подписи для UI.

### UI и формы

- **Reactive forms** + фабрика формы (`UserFormFactoryService`).
- **`InputField` / `SelectField`** - **ControlValueAccessor** на базе `BaseValueAccessor`: единая логика ошибок, `required`, disabled.
- Тексты валидации передаются через **`errorMessages`** (удобно подменить под i18n или разные сценарии без правки контрола).
- **`UserList`** — `contentChild` + `ngTemplateOutlet`: можно переопределить шаблон карточки; по умолчанию — `UserCard`.
- **Фильтр по роли** синхронизируется с **`queryParams`** через переиспользуемый **`UrlSyncService`** (двусторонняя связь формы и URL, debounce при записи в URL).

### Диалог редактирования

- В диалог через `MAT_DIALOG_DATA` передаётся **целая сущность `User`**. Альтернатива — только `id` и загрузка с API; для объёма задания текущий вариант проще и достаточен.
- **`disableClose: true`** на основном диалоге — закрытие только через кнопки.
- При **несохранённых изменениях** (`valueChanges` + сравнение с начальным значением) при Cancel открывается **`DialogWarning`** с подтверждением.
- После успешного **update** список обновляется в store из ответа API (без повторного `fetchUsers`). Отдельный refetch после закрытия диалога здесь счёл избыточным.

### Ошибки

- Ошибки загрузки списка и обновления пользователя — **локальные `signal`** на `UsersPage` / `UserDialog` + Retry на странице.
- В store отдельный error не храню: для двух сценариев UI проще и явнее.
- Сбои API на тестовом стенде проверял через **блокировку домена** в DevTools — Network.
- На проде к этому стоит добавить разбор **HTTP status**, типов ошибок и, при необходимости, централизованный error handler / уведомления.

### Стили

Минимальные SCSS для читаемой вёрстки: BEM на карточке, общий вид полей формы.

### Тесты

**InputField**

CVA: writeValue, onChange / onTouched, setDisabledState, парсинг number; интеграция с reactive form — синхронизация value, ввод пользователя, показ .error-message после touch/blur

**UsersFacadeService**

Маппинг DTO - User, fallback неизвестной роли UserRole.User, маппинг формы payload API, обновление store, сброс loading / updating при ошибке API

## Запуск

```bash
ng serve
npm test