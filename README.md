# Ular: дизайн-система

Единые правила оформления всех продуктов группы компаний Ular: мобильное приложение, сайт и Портал Ular,
UlarTech Service, QazDesk внутри портала, презентации, документы, обложки новостей. Здесь записано, как выглядит
бренд, какие цвета, шрифты, размеры и элементы брать и почему так решено.

Вид у продукта может быть свой, **поведение общих механизмов одинаковое** ([docs/13-behavior.md](docs/13-behavior.md)).

Правило одно: **своих цветов, размеров и приемов не придумываем.** Нужного нет - сначала добавляем сюда через
pull request, потом используем.

## С чего начать

| Задача | Читать |
|---|---|
| Логотип, знак, значок UlarTech Service | [docs/01-brand.md](docs/01-brand.md) |
| Цвета, светлая и темная тема, статусы | [docs/02-color.md](docs/02-color.md) |
| **Новый продукт: с чего начать, по шагам** | [docs/19-new-app.md](docs/19-new-app.md) |
| Как сделать цвет ярким и читаемым, подбор и проверка | [docs/18-color-system.md](docs/18-color-system.md) |
| Шрифты и размеры текста | [docs/03-type.md](docs/03-type.md) |
| Отступы, сетка, выравнивание | [docs/04-layout.md](docs/04-layout.md) |
| Скругления, тени, движение, смена темы | [docs/05-shape-motion.md](docs/05-shape-motion.md) |
| Кнопки, поля, таблицы, меню, карточки | [docs/06-components.md](docs/06-components.md) |
| Тексты интерфейса | [docs/07-copy.md](docs/07-copy.md) |
| Чего не делаем (признаки «ИИ-вида») | [docs/08-dont.md](docs/08-dont.md) |
| Приложение, сайт и портал, UlarTech Service, презентации, документы, обложки | [docs/09-platforms.md](docs/09-platforms.md) |
| Меню слева портала: строение, размеры, разделы, свернутое меню | [docs/12-portal-menu.md](docs/12-portal-menu.md) |
| Поведение: тема, вход, код, ошибки, связь, формы, разрешения | [docs/13-behavior.md](docs/13-behavior.md) |
| iPhone, Android, браузер, выход в магазины | [docs/14-ios-android-web.md](docs/14-ios-android-web.md) |
| Доступность | [docs/15-accessibility.md](docs/15-accessibility.md) |
| Правила разработки | [docs/16-development.md](docs/16-development.md) |
| Источники и лицензии | [docs/17-sources.md](docs/17-sources.md) |
| Проверка перед сдачей | [docs/10-checklist.md](docs/10-checklist.md) |
| Все решения с датами | [DECISIONS.md](DECISIONS.md) |
| Где сейчас расходятся продукты | [docs/11-open-questions.md](docs/11-open-questions.md) |

Наглядно все токены и элементы в обеих темах: [preview/index.html](preview/index.html).

## Что в репозитории

| Папка | Что внутри |
|---|---|
| `tokens/tokens.json` | Источник всех значений: цвета обеих тем, шрифты, шкалы, движение, числа поведения |
| `tokens/tokens.css` | Переменные CSS для сайта, портала, веб-панелей. Собирается из json |
| `tokens/tokens.ts` | Те же значения для React Native и TypeScript. Собирается из json |
| `assets/logo` | Логотип: цветной, для темного фона, белый, графитовый (SVG) |
| `assets/mark` | Знак без слова: оранжевый, белый, графитовый |
| `assets/techservice` | Значок UlarTech Service |
| `assets/graphics` | Лепестки для фона баннеров |
| `preview/` | Страница с образцами |
| `tools/build-tokens.mjs` | Сборка tokens.css и tokens.ts с проверкой контраста и насыщенности |
| `tools/color.mjs` | Измерить цвет и подобрать его роли для двух тем |

PNG логотипов, иконки приложения, шрифты Onest и Roboto Mono (лицензия OFL) и исходные PDF брендбука лежат в
бренд-ките отдела. Шрифт Aeonik платный и в репозиторий не входит.

## Как подключить

Сайт, портал, веб-панель:

```css
@import "ular-design/tokens/tokens.css";

.button-main {
  height: var(--size-control);
  border-radius: var(--r-control);
  background: var(--accent);
  color: var(--text-on-accent);
}
```

Тема переключается атрибутом `data-theme="light"` или `data-theme="dark"` на `<html>`.

Мобильное приложение: значения из `tokens/tokens.ts` (`lightColors`, `darkColors`, `radius`, `space`, `size`,
`motion`, `behavior`).

## Как изменить

Коротко: ветка, правка, снимки до и после в светлой и темной теме, строка в `DECISIONS.md`, pull request.
Подробно: [CONTRIBUTING.md](CONTRIBUTING.md).

```
npm run build   # собрать tokens.css и tokens.ts, проверить контраст
```
