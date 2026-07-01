# A One Admin Platform

Super Admin + Manager admin panel — **PostgreSQL + Node.js + JWT**.  
Purana billing POS (`aone-jewelry-pos`) alag chalta rahega (Firebase). Yeh naya system sirf admin/manager ke liye hai.

```
[Purana POS Firebase]  --export JSON-->  [PC]  --import script-->  [VPS PostgreSQL + API + React]
```

## Architecture

| Layer | Tech |
|-------|------|
| API | Node 20, Express, TypeScript, Prisma |
| DB | PostgreSQL 16 |
| Web | React 19, Vite, Tailwind |
| Auth | JWT + bcrypt (**Firebase nahi**) |
| Roles | `SUPER_ADMIN`, `MANAGER` only |
| Deploy | Hostinger VPS, PM2, Nginx |

## Folder structure

```
aone-admin-platform/
├── apps/
│   ├── api/          # Express API + Prisma
│   └── web/          # React UI (purane POS jaisa layout)
├── packages/
│   └── shared/       # Types, roles, constants
├── scripts/          # Migration + VPS deploy
├── nginx/            # Production templates
├── data/             # migration.json (gitignored)
├── docker-compose.yml
└── ecosystem.config.js
```

---

## شروع کریں — Roman Urdu (Beginners)

### Yeh system kya hai?

- **Purana POS** = dukan par billing (biller/cashier) — **mat band karo**
- **Naya platform** = office se Super Admin + Manager reports — **PostgreSQL par**

### Pehle kya chahiye?

1. **Node.js 20** — [nodejs.org](https://nodejs.org)
2. **Docker Desktop** (local test) — optional lekin recommended
3. **Git** — GitHub par code push ke liye

### Step 1 — Folder aur Git

```powershell
cd D:\Advance_POS\aone-admin-platform
git init
git add .
git commit -m "Initial scaffold: monorepo api + web"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/aone-admin-platform.git
git push -u origin main
```

### Step 2 — Dependencies install

```powershell
cd D:\Advance_POS\aone-admin-platform
npm install
```

### Step 3 — Database (Docker)

```powershell
docker compose up -d
```

Check: `docker ps` — `aone-admin-postgres` running hona chahiye.

### Step 4 — API setup

```powershell
cd apps\api
copy .env.example .env
npm run db:generate
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```

API: `http://localhost:3001`  
Health: `http://localhost:3001/api/health`

**Dev login (seed ke baad):**
- Email: `admin@aone.local`
- Password: `Admin@12345`

### Step 5 — Web (dusri terminal)

```powershell
cd D:\Advance_POS\aone-admin-platform\apps\web
copy .env.example .env
npm run dev
```

Browser: `http://localhost:5173`

### Agar Docker nahi hai?

PostgreSQL khud install karo aur `apps/api/.env` mein `DATABASE_URL` set karo.

### Agla kaam (AI prompts)

Master doc: `aone-jewelry-pos/docs/master/09-ZERO-TO-LIVE-FULL-MASTER-CHAT.md`

| Prompt | Kaam |
|--------|------|
| M2 | Full Prisma schema + tables |
| M3 | Firebase JSON import script |
| M4 | Auth complete (refresh tokens) |
| M5 | Saari REST APIs |
| M6 | Full UI clone from old POS |

---

## English — Quick start

```bash
npm install
docker compose up -d
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
npm run db:migrate --workspace=@aone/api
npm run db:seed --workspace=@aone/api
npm run dev:api   # terminal 1
npm run dev:web   # terminal 2
```

## API endpoints (scaffold)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | DB ping |
| GET | `/api/setup/status` | `needsSetup` flag |
| POST | `/api/setup/bootstrap` | First-time setup |
| POST | `/api/auth/login` | JWT login |
| GET | `/api/auth/me` | Current user |
| POST | `/api/auth/logout` | Clear refresh tokens |

## Production (VPS)

1. `bash scripts/vps/01-bootstrap.sh`
2. Clone repo to `/var/www/aone-admin-platform`
3. Configure `apps/api/.env` and `apps/web/.env`
4. `bash scripts/vps/deploy.sh`
5. Copy `nginx/*.conf` to `/etc/nginx/sites-available/`
6. `pm2 start ecosystem.config.js`
7. `certbot --nginx` for SSL

## Rules

- **No Firebase** in this repo
- Biller/Cashier roles stay on old POS only
- Manager branch access enforced in API (`branchScope`)
- Migration import is **manual** — never auto on server start

## License

Private — A One Jewelry internal use.
