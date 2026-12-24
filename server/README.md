# Task Manager Server

Backend-приложение для управления задачами на NestJS, TypeORM и PostgreSQL.

## 1. Установка зависимостей

```bash
npm install
```

## 2. Настройка окружения

Создать файл `.env` в корне проекта:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=
DB_PASSWORD=
DB_NAME=
```

Указать значения для пользователя и пароля PostgreSQL.

## 3. Запуск PostgreSQL через Docker

Запустить контейнер с базой данных:

```bash
docker compose up -d
```

## 4. Работа с миграциями бд

### Применить миграции

```bash
npm run migration:run -- -d src/data-source.ts
```

### Создать новую миграцию

После изменения Entity создать миграцию:

```bash
npm run migration:generate -- src/database/migrations/MigrationName -d src/data-source.ts
```

После генерации применить её:

```bash
npm run migration:run -- -d src/data-source.ts
```

### Отменить последнюю миграцию

```bash
npm run migration:revert -- -d src/data-source.ts
```

## 5. Запуск проекта

Запуск в режиме разработки с автоматической перезагрузкой:

```bash
npm run start:dev
```

Запуск в обычном режиме:

```bash
npm run start
```

После запуска API будет доступно по адресу:

```text
http://localhost:3000
```
