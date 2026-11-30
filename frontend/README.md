# TuitionEase

Frontend: Next.js 14 + Tailwind + react-hook-form + zod (this folder).
Backend: Django + Django REST Framework (`backend/`).

## 1. Backend (http://localhost:8000)
```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py create_default_admin   # admin / admin123
python manage.py runserver
```
Admin panel: http://localhost:8000/admin/  (user `admin`, password `admin123`)

## 2. Frontend (http://localhost:3000)
```bash
npm install
npm run dev
```
`.env.local` sets `NEXT_PUBLIC_API_URL=http://localhost:8000`.

## API
| Method | URL | Purpose |
|---|---|---|
| POST | /api/auth/signup/ | create account, returns token + user |
| POST | /api/auth/login/ | log in with email + password |
| GET | /api/auth/me/ | current user (Authorization: Token ...) |
| POST | /api/auth/logout/ | delete the token |

Change the `admin123` password and `SECRET_KEY` before deploying anywhere public.
