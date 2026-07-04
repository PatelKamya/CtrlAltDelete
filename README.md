# CtrlAltDelete

A forensic diagnostic web app that analyzes relationships — situationships, friendships, jobs, family dynamics, roommate situations — and delivers a verdict: red flag count, severity level, and a category-specific archetype label.

**Visual identity:** noir investigation lab. Not wellness pastel. Not Buzzfeed quiz. Theater, tension, evidence.

## Tech Stack

- **Frontend:** React + Vite + Three.js
- **Backend:** FastAPI + SQLAlchemy
- **Database:** PostgreSQL

## Quick Start

### Option A: Docker Compose (everything)

```bash
docker compose up --build
```

Open [http://localhost](http://localhost)

### Option B: Local dev

#### 1. Start PostgreSQL

```bash
docker compose up -d db
```

#### 2. Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt
copy .env.example .env

uvicorn app.main:app --reload --port 8000
```

#### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Features

- **5 relationship contexts** with distinct questions, tone, and archetypes
- **Two input paths:** Quick File (multiple choice) and Deep Dive (free text / pasted messages) or Full Investigation (both)
- **Tension mechanic:** Signal strength meter + Three.js evidence scanner escalate as you progress
- **Balanced verdict:** Red flags AND green flags — bad signals feel earned
- **Safety override:** Detects abuse/threats/self-harm language and switches to helpful resources immediately. Also includes a collapsible safety notice on the text input page
- **Shareable results:** Downloadable PNG case file, copy verdict text, copy shareable session link, share on X/Twitter, share on WhatsApp
- **Full Docker setup:** Backend, frontend, and PostgreSQL all containerized via Docker Compose

## API

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/api/categories` | GET | List investigation contexts |
| `/api/categories/{id}/questions` | GET | Category-specific questions |
| `/api/analyze` | POST | Run forensic analysis |
| `/api/sessions/{id}` | GET | Retrieve saved session |

## Project Structure

```
CtrlAltDelete/
├── backend/
│   ├── Dockerfile
│   ├── .env.example
│   ├── requirements.txt
│   └── app/
│       ├── main.py
│       ├── models.py
│       ├── routers/analyze.py
│       └── services/
│           ├── analyzer.py
│           ├── categories.py
│           └── safety.py
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── src/
│       ├── components/
│       │   ├── EvidenceScanner.jsx  (Three.js)
│       │   ├── SignalMeter.jsx
│       │   ├── SafetyMode.jsx
│       │   ├── VerdictReveal.jsx
│       │   ├── ResultCard.jsx
│       │   └── ...
│       └── api/client.js
├── docker-compose.yml
└── README.md
```

## Safety Note

If user input suggests real danger (abuse, threats, self-harm), the app stops the playful investigation and surfaces crisis resources. This is built into the analysis pipeline from the start — not bolted on.

The safety check also runs against quiz answer labels (not just free text), and a collapsible warning is shown above the text input for awareness.
