# Decision log — Character Catalog (Task 2)

Решение: React Router, declarative mode.
Обоснование: Declarative mode достаточен для всех функциональных требований задачи (пагинация/поиск через useSearchParams, detail через useParams, nested layout через Outlet, 404 через Navigate). Data mode с loader'ами не даёт критичного преимущества: нет требований к загрузке данных до рендера или SSR, а useEffect + локальный loading-стейт покрывает требование «loading indicator while details load». Declarative mode проще, знаком по программе курса и снижает риск ошибок.
Нюанс: в declarative mode при быстрой смене detail view возможна race condition — решается cleanup-функцией в useEffect (флаг ignore или AbortController). В data mode это делает loader через AbortSignal, но требует отдельной реализации. На выбор режима не влияет.

1. Схема URL

Решение: ?page=N (всегда, включая page=1), /characters/:id?page=N для detail, ?search=... для поиска, сброс page=1 при поиске.
Обоснование: требование FAQ — page=1 всегда в URL; query-параметры не участвуют в матчинге маршрута, поэтому /characters и /characters?page=1 — один маршрут; page и search читаются через useSearchParams, что делает URL единственным источником состояния (URL-driven state).

2. API

Решение: Rick & Morty API (https://rickandmortyapi.com/api/character).
Обоснование: key-free, paginated (info.pages, info.next), есть detail endpoint, стабильная форма ответа { info, results }. Подходит под требование «any key-free paginated API».

3. Отмена запросов

Решение: AbortController в useCharacters, signal передаётся в fetch.
Обоснование: защита от race condition при быстрой смене страниц/поиска; AbortError игнорируется (отмена — не ошибка).

4. Обработка ошибок

Решение: кастомная HttpError с полем status; 404 поиска → «Not found», остальные → сообщение ошибки.
Обоснование: Rick & Morty API возвращает 404 при пустом результате поиска; нужно отличать «ничего не найдено» от ошибки сервера.

5. Деплой

Решение: Netlify (https://mpshenov-task2-routing.netlify.app), SPA fallback через public/_redirects (/* → /index.html 200).
Обоснование: Netlify деплоит статику без доступа к приватному репо; _redirects обеспечивает прямые заходы на nested URL (/characters/5) и перезагрузку без 404 от хостинга.

6. E2E scope

Решение: Playwright specs в e2e/ против production build (pnpm build && pnpm preview): 404 + ссылка назад, поиск + сброс page=1, пагинация (Next → page=2), open/close detail view.
Обоснование: покрывают ключевые user journeys из Feature 9; запуск против build соответствует тому, как приложение оценивается; page-object не вводили — сценариев мало, inline-локаторы читаемее.
