# ValidateAI – AI Startup Intelligence Platform

A production-ready, full-stack MERN SaaS platform powered by **Grok AI** (x.ai) for validating startup ideas and providing comprehensive startup intelligence.

## 🚀 Features

- **AI Startup Validation** — Complete analysis with score, SWOT, competitors, revenue forecast
- **20 AI Tools** — Name generator, pitch builder, market scanner, pricing strategy & more
- **AI Co-Founder Chat** — Powered by Grok AI for real-time startup mentoring
- **Analytics Dashboard** — Visual insights across all validations
- **Market Research** — Deep market analysis for any industry
- **Competitor Hub** — Competitive intelligence and positioning
- **Revenue Center** — Revenue modeling, unit economics, projections
- **Marketing Lab** — Campaign generation and growth strategies
- **Brand Studio** — Complete brand identity generation
- **Launch Planner** — Week-by-week launch roadmap

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + Tailwind CSS + Framer Motion |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| AI | Grok AI (x.ai) — `grok-3` |
| Charts | Recharts |
| Icons | Lucide React |

## 📦 Installation

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Grok API Key from [console.x.ai](https://console.x.ai)

### 1. Clone & Install

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 2. Configure Environment Variables

**Server** — copy `server/.env.example` to `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/validateai
JWT_SECRET=your_secret_key_min_32_chars
GROK_API_KEY=xai-your-grok-api-key
GROK_MODEL=grok-3
CLIENT_URL=http://localhost:5173
```

**Client** — copy `client/.env.example` to `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Get Your Grok API Key
1. Visit [console.x.ai](https://console.x.ai)
2. Create an account and generate an API key
3. Add it to `server/.env` as `GROK_API_KEY`

### 4. Run the Application

```bash
# Terminal 1 — Start backend
cd server && npm run dev

# Terminal 2 — Start frontend
cd client && npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 🗂 Project Structure

```
validateai/
├── client/                    # React frontend
│   └── src/
│       ├── pages/            # All page components
│       ├── layouts/          # DashboardLayout
│       ├── components/ui/    # Reusable UI components
│       ├── context/          # AuthContext
│       └── services/api.js   # Axios API service
└── server/                   # Express backend
    ├── routes/               # auth, reports, ai
    ├── models/               # User, Report schemas
    ├── services/grokService.js # Grok AI integration
    └── middleware/           # auth, rateLimiter, errorHandler
```

## 🔑 Key Environment Variables

| Variable | Description |
|----------|-------------|
| `GROK_API_KEY` | Your Grok API key from x.ai |
| `GROK_MODEL` | Model to use (default: `grok-3`) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | JWT signing secret (32+ chars) |
| `CLIENT_URL` | Frontend URL for CORS |

## 📄 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get user profile |
| PUT | `/api/auth/profile` | Update profile |
| PUT | `/api/auth/password` | Change password |
| POST | `/api/reports/validate` | Validate startup idea |
| GET | `/api/reports` | Get all reports |
| GET | `/api/reports/:id` | Get single report |
| DELETE | `/api/reports/:id` | Delete report |
| POST | `/api/ai/tool` | Run AI tool |
| POST | `/api/ai/chat` | AI Co-Founder chat |

## 🎨 Design System

- **Font**: Poppins
- **Primary**: `#7c3aed` (Violet)
- **Secondary**: `#4f46e5` (Indigo)
- **Success**: `#10b981` (Emerald)
- **Warning**: `#f59e0b` (Amber)
- **Danger**: `#ef4444` (Red)
- **Style**: Glassmorphism + Bento Grid + Gradient UI

## 🚢 Deployment

**Frontend** (Vercel):
```bash
cd client && npm run build
# Deploy dist/ to Vercel
```

**Backend** (Railway/Render):
```bash
# Set all env vars in your hosting platform
# Start command: node index.js
```

---

Built with ❤️ using Grok AI, React, and Node.js
