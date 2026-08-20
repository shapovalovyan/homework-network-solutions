# Решение тестового задания для ООО «Сетевые Решения»

## 📝 Описание проекта

Тестовое задание — Fullstack-приложение для учёта внутренних заявок.  
Реализован **бэкенд на FastAPI + SQLAlchemy 2.0 (async)** с миграциями Alembic, **фронтенд на React + Redux Toolkit + TypeScript** с мультистейдж Docker-сборкой на nginx.  
Проект полностью покрывает требования ТЗ: CRUD, фильтрация, поиск, сортировка, пагинация, бизнес-правила, админ-доступ, а также включает дополнительные улучшения UX (отображение времени в зоне сервера, поле _«Обновлена»_).

---

## 🛠 Стек технологий

### Бэкенд

- **Python 3.10+**
- **FastAPI** — веб-фреймворк
- **SQLAlchemy 2.0 (async)** — ORM
- **SQLite** — БД (с поддержкой Alembic)
- **Pydantic v2** — валидация данных (с `ConfigDict`)
- **Python logging** — логирование
- **Uvicorn** — ASGI-сервер

### Фронтенд

- **React** (функциональные компоненты, хуки)
- **Redux Toolkit** — управление состоянием
- **React Router** — маршрутизация
- **Axios** — HTTP-запросы
- **Tailwind CSS** — стилизация (с поддержкой тёмной темы)
- **Vite** — сборка
- **Nginx** — раздача статики (в Docker)

После сборки:

- **Бэкенд будет доступен по адресу: [http://localhost:8000](http://localhost:8000)**

- **Фронтенд — по адресу: [http://localhost:80](http://localhost:80) (или [http://localhost](http://localhost))**

Документация Swagger: [http://localhost:8000/docs](http://localhost:8000/docs)

## 🧪 Запуск в режиме разработки (без Docker)

### 1. Клонирование репозитория

```bash
git clone https://github.com/shapovalovyan/homework-network-solutions.git
cd homework-network-solutions
```

---

### Бэкенд

```bash
cd backend
python -m venv venv
source venv/bin/activate   # или venv\Scripts\activate
pip install -r requirements.txt
alembic upgrade head       # применяем миграции
uvicorn app.main:app --reload
```

---

### Фронтенд

```bash
cd frontend
npm install
npm run dev
```

Приложение запустится на http://localhost:5173.

---

## 📁 Структура проекта

### Корневая директория

```
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                 # точка входа (с lifespan)
│   │   ├── database.py             # настройка БД (async)
│   │   ├── models.py               # SQLAlchemy модели (Enum наследуют str)
│   │   ├── schemas.py              # Pydantic схемы (с ConfigDict)
│   │   ├── crud.py                 # CRUD-операции (SQLAlchemy 2.0)
│   │   ├── dependencies.py         # зависимости (админ, БД)
│   │   ├── routers/
│   │   │   ├── tickets.py          # эндпоинты заявок
│   │   │   ├── stats.py            # статистика
│   │   │   └── auth.py             # аутентификация
│   │   └── logger.py               # настройка логирования
│   ├── migrations/                    # миграции
│   ├── Dockerfile                  # Dockerfile для бэкенда
│   └── ...
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── Statistics.jsx
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   └── authSlice.js
│   │   │   ├── theme/
│   │   │   │   ├── themeSlice.js
│   │   │   │   ├── ThemeSwitcher.jsx
│   │   │   │   └── useTheme.js
│   │   │   ├── ticketDetails/
│   │   │   │   ├── SelectedTicketDetails.jsx
│   │   │   │   └── ticketDetailsSlice.js
│   │   │   └── ticketList/
│   │   │       ├── AddTicketForm.jsx
│   │   │       ├── DeleteIcon.jsx
│   │   │       ├── FilterStatus.jsx
│   │   │       ├── Pagination.jsx
│   │   │       ├── PrioritySelect.jsx
│   │   │       ├── Select.jsx
│   │   │       ├── StatusSelect.jsx
│   │   │       ├── ticketConstants.js
│   │   │       ├── TicketFilters.jsx
│   │   │       ├── TicketsList.jsx
│   │   │       ├── ticketsSlice.js
│   │   │       └── useTicketsDataLoading.js
│   │   ├── pages/
│   │   │   ├── Auth.jsx
│   │   │   └── Home.jsx
│   │   ├── UI/
│   │   │   ├── Button.jsx
│   │   │   ├── IconButton.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── NavLinkMenu.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── store.js
│   ├── Dockerfile                  # мультистейдж (Vite + Nginx)
│   ├── nginx.conf
│   ├── package.json
│   └── ...
├── docker-compose.yml
└── README.md
```

---

## 🔐 Бизнес-правила

- **Создание заявки — статус `new`, приоритет по умолчанию `normal`.**

- **Редактирование (PATCH `/tickets/{id}`) — разрешено только для полей `title`, `description`, `priority`. Запрещено, если статус done.**

- **Изменение статуса (PATCH `/tickets/{id}/status`) — запрещено переводить `done` в другой статус. При переводе в `done` автоматически устанавливается `closed_at`.**

- **Удаление (DELETE `/tickets/{id}`) — только администратор (`admin:admin`). Запрещено удалять заявки в статусе `done`.**

Пагинация, фильтрация, поиск, сортировка — выполняются на бэкенде.

Валидация полей: `title` (3–120 символов), `description` (до 1000 символов).

---

## 🖥️ Особенности фронтенда

- **Отображение времени** — все даты показываются в московской временной зоне (Europe/Moscow) для единообразия с логами сервера.
- **Поле «Обновлена»** — в списке заявок и в деталях отображается дата последнего изменения, если она отличается от даты создания.
- **Хедер** — содержит логотип, название проекта и навигацию, адаптирован для тёмной темы.
- **Адаптивность** — интерфейс корректно отображается на мобильных устройствах.

---

## 📡 API Эндпоинты

### Заявки (`/tickets`)

| Метод  | Эндпоинт               | Описание                                                                |
| ------ | ---------------------- | ----------------------------------------------------------------------- |
| POST   | `/tickets/`            | Создать новую заявку                                                    |
| GET    | `/tickets/`            | Получить список заявок с фильтрацией, поиском, сортировкой и пагинацией |
| PATCH  | `/tickets/{id}`        | Обновить поля `title`, `description`, `priority` (проверка на `done`)   |
| PATCH  | `/tickets/{id}/status` | Изменить статус (проверка на `done`)                                    |
| DELETE | `/tickets/{id}`        | Удалить заявку (только админ, проверка на `done`)                       |

#### Параметры GET `/tickets/`

- `status` — `new`, `in_progress`, `done`
- `priority` — `low`, `normal`, `high`
- `search` — поиск по `title` и `description`
- `sort_by` — `created_at` или `priority` (валидируется через Enum)
- `order` — `asc` или `desc`
- `page` — номер страницы (>=1)
- `size` — количество на странице (1–100)

### Статистика (`/stats`)

| Метод | Эндпоинт                        | Описание                                   |
| ----- | ------------------------------- | ------------------------------------------ |
| GET   | `/stats/priority-closed`        | Количество закрытых заявок по приоритетам  |
| GET   | `/stats/status-counts`          | Количество заявок по статусам              |
| GET   | `/stats/total-count`            | Общее количество активных заявок           |
| GET   | `/stats/closed-timeline?days=N` | График закрытых заявок за последние N дней |

### Аутентификация (`/auth`)

| Метод | Эндпоинт      | Описание                                             |
| ----- | ------------- | ---------------------------------------------------- |
| POST  | `/auth/login` | Проверка учетных данных администратора (admin:admin) |

---

## 🧪 Примеры запросов (cURL)

### Создание заявки

```bash
curl -X POST "http://localhost:8000/tickets/" \
  -H "Content-Type: application/json" \
  -d '{"title": "Срочный ремонт", "description": "Не работает принтер", "priority": "high"}'
```

### Получение списка (с фильтром и пагинацией)

```bash
curl "http://localhost:8000/tickets/?status=new&page=2&size=5&sort_by=priority&order=desc"
```

### Обновление заголовка

```bash
curl -X PATCH "http://localhost:8000/tickets/1" \
  -H "Content-Type: application/json" \
  -d '{"title": "Новое название"}'
```

### Изменение статуса

```bash
curl -X PATCH "http://localhost:8000/tickets/1/status" \
  -H "Content-Type: application/json" \
  -d '{"status": "in_progress"}'
```

### Удаление (только админ)

```bash
curl -X DELETE "http://localhost:8000/tickets/1" \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin"}'
```

### Вход админа

```bash
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin"}'
```

---

## 📊 Логирование

- Все действия (создание, обновление, удаление) логируются с уровнем `INFO`.
- Неудачные попытки входа фиксируются с уровнем `WARNING`.
- Логи выводятся в консоль с временной меткой.

Пример:

```
2026-08-20 14:23:45,567 - ticket_app - INFO - Создана заявка id=1 title='Срочный ремонт'
2026-08-20 14:24:01,234 - ticket_app - WARNING - Неудачная попытка входа: username='user'
```

---

## 🐳 Docker-сборка

В проекте реализована мультистейдж сборка фронтенда:

`Этап build` — сборка Vite.

`Этап production` — раздача статики через Nginx.

Запуск командой:

```bash
docker-compose up --build
```

---

## 📦 Зависимости (requirements.txt)

```
alembic>=1.18.5
fastapi==0.111.0
uvicorn==0.30.0
sqlalchemy==2.0.31
aiosqlite==0.20.0
pydantic==2.8.0
python-dotenv==1.0.1
```

---

## 👨‍💻 Автор

**Шаповалов Ян**  
GitHub: [https://github.com/shapovalovyan](https://github.com/shapovalovyan)  
Telegram: @Shapovalov_yan

---

## 📄 Лицензия

Данный проект выполнен в рамках тестового задания и не предназначен для коммерческого использования.
