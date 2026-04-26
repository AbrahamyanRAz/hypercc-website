# HyperCC Website

Полноценный многостраничный веб-сайт для компании HyperCC (колл-центр и аутсорсинг продаж).

## Стек
- Frontend: React + TypeScript + Vite
- UI: Tailwind CSS + Framer Motion
- Routing: React Router
- Backend: Node.js + Express
- DB: MongoDB + Mongoose

## Быстрый старт
1. Установите зависимости:
   ```bash
   npm install
   ```
2. Скопируйте env файл:
   ```bash
   cp server/.env.example server/.env
   ```
3. Запустите MongoDB локально.
4. Запустите проект:
   ```bash
   npm run dev
   ```

Frontend: `http://localhost:5173`
Backend: `http://localhost:4000`

## API
- `POST /api/contact` — отправка формы контакта
- `POST /api/apply` — отклик на вакансию с файлом резюме
- `POST /api/blog` — создание статьи
