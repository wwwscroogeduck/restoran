# Ресторан - Веб-сайт

Веб-сайт ресторана, созданный с использованием React, TypeScript и Tailwind CSS.

## Технологии

- **React 18** - Библиотека для создания пользовательских интерфейсов
- **TypeScript** - Типизированный JavaScript
- **Vite** - Быстрый инструмент сборки
- **Tailwind CSS** - Utility-first CSS фреймворк
- **React Router** - Маршрутизация для React приложений

## Установка

1. Установите зависимости:

```bash
npm install
```

2. Запустите сервер разработки и API сервер:

**Вариант 1: Запустить всё вместе (рекомендуется)**

```bash
npm run dev:all
```

3. Откройте браузер и перейдите по адресу `http://localhost:5173`

**Примечание:** API сервер будет работать на `http://localhost:3001`

## Структура проекта

```
restoraunt/
├── src/
│   ├── components/      # React компоненты
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Menu.tsx
│   │   ├── Gallery.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── App.tsx         # Главный компонент
│   ├── main.tsx        # Точка входа
│   └── index.css       # Глобальные стили
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```
