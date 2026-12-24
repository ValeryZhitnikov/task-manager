# Task Manager

Fullstack-приложение для управления задачами. Позволяет создавать, просматривать, редактировать и удалять задачи, а также назначать им категории и статусы.

Проект состоит из backend API и frontend-клиента, расположенных в одном Git-репозитории (monorepo).

## Технологический стек

### Backend
- **NestJS** — серверный фреймворк.
- **TypeORM** — ORM для работы с базой данных.
- **PostgreSQL** — реляционная база данных.
- **Docker Compose** — запуск PostgreSQL.
- **class-validator** — валидация входящих данных.

### Frontend
- **React 19** — пользовательский интерфейс.
- **TypeScript** — типизация.
- **Vite** — сборка и dev-сервер.
- **React Router** — маршрутизация.
- **TanStack Query** — управление серверным состоянием.
- **Axios** — HTTP-запросы к API.
- **React Hook Form + Zod** — работа с формами и валидация.
- **Tailwind CSS 4** — стилизация.
- **shadcn/ui** — UI-компоненты.

## Структура проекта

```text
task-manager/
├── client/                 # Frontend-приложение
│   ├── src/
│   ├── .env.example
│   └── package.json
│
├── server/                 # Backend-приложение
│   ├── src/
│   ├── .env.example
│   ├── docker-compose.yml
│   └── package.json
│
├── .gitignore
└── README.md
```

## Требования

Для запуска проекта необходимы:
- Node.js
- npm
- Docker и Docker Compose

## Установка и запуск

### 1. Клонирование репозитория

```bash
git clone https://github.com/ValeryZhitnikov/task-manager.git
cd task-manager
```

### 2. Backend

Перейти в директорию backend:

```bash
cd server
```

Установить зависимости:

```bash
npm install
```

#### Настройка окружения

Создать файл `.env` на основе `.env.example`.

Пример конфигурации:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=task_manager
DB_PASSWORD=your_password
DB_NAME=task_manager
```

Значения `DB_USERNAME`, `DB_PASSWORD` и `DB_NAME` используются при создании контейнера PostgreSQL. При необходимости их можно изменить.

#### Запуск PostgreSQL

Из директории `server` выполнить:

```bash
docker compose up -d
```

PostgreSQL будет доступен на порту `5432`.

#### Работа с миграциями

Применить существующие миграции:

```bash
npm run migration:run -- -d src/data-source.ts
```

Создать новую миграцию после изменения Entity:

```bash
npm run migration:generate -- src/database/migrations/MigrationName -d src/data-source.ts
```

Применить новую миграцию:

```bash
npm run migration:run -- -d src/data-source.ts
```

Отменить последнюю миграцию:

```bash
npm run migration:revert -- -d src/data-source.ts
```

#### Запуск backend

Режим разработки с автоматической перезагрузкой:

```bash
npm run start:dev
```

Обычный запуск:

```bash
npm run start
```

После запуска API будет доступно по адресу:

```text
http://localhost:3000
```

### 3. Frontend

Открыть второй терминал и перейти в директорию frontend:

```bash
cd client
```

Установить зависимости:

```bash
npm install
```

#### Настройка окружения

Создать файл `.env` на основе `.env.example`:

```env
VITE_API_URL=http://localhost:3000/v1
```

#### Запуск frontend

Запустить dev-сервер:

```bash
npm run dev
```

Frontend будет доступен по адресу:

```text
http://localhost:5173
```

## API

Основной адрес API:

```text
http://localhost:3000/v1
```

Основные ресурсы:

| Ресурс | Endpoint |
|---|---|
| Задачи | `/tasks` |
| Категории задач | `/task-categories` |