 <div align="center">

# ♟️ CAISSORA

### Master the Game. Understand Every Move.

**An interactive chess learning and training platform.**

Learn openings, sharpen your tactical vision, master endgames, analyze positions, and track your progress, all in one place.

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Flask](https://img.shields.io/badge/Backend-Flask-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![Stockfish](https://img.shields.io/badge/Engine-Stockfish-65A30D?style=for-the-badge)](https://stockfishchess.org/)

[**Explore Repository**](https://github.com/sh3954-design/Caissora)

</div>

---

## ♜ About Caissora

**Caissora** is an interactive chess education and training platform designed to help players understand chess beyond simply making moves.

Whether you're exploring your first opening, studying positional ideas, solving tactical puzzles, or analyzing complex positions, Caissora brings essential chess learning tools together in one environment.

Built around structured learning, practical exercises, and continuous improvement, the platform aims to make chess education more accessible and engaging.

> Don't just play chess. Understand it.

## ✨ Features

| Feature | Description |
|---|---|
| ♟️ **Opening Library** | Explore and study different chess openings. |
| 🧠 **Middlegame Strategy** | Understand positional concepts, strategic ideas, and tactics. |
| ♜ **Endgame Studies** | Learn essential pawn and rook endgame techniques. |
| 🎯 **Tactical Training** | Improve calculation and pattern recognition through puzzles. |
| 📚 **Interactive Lessons** | Study chess concepts through structured learning materials. |
| ♛ **Analysis Board** | Explore positions, variations, and possible moves. |
| 🔍 **Opening Explorer** | Explore opening positions using Lichess integration. |
| 📊 **Progress Tracking** | Monitor your learning journey and training progress. |
| ⚔️ **Practice Modes** | Develop practical chess skills through interactive exercises. |

## 🛠️ Technology Stack

**Backend**
- Python 3.10+
- Flask
- SQLite database

**Frontend**
- HTML5
- CSS3
- JavaScript (ES Modules)

**Chess Libraries & Engine**
- chess.js 1.4.0
- chessboard2 0.5.0
- Stockfish.js 19 (Lite, single-threaded)
- Lichess Opening Explorer API

**Development & Testing**
- Git and GitHub
- Node.js 20+
- Pytest
- Python Virtual Environment

## 📁 Project Structure

```text
Caissora/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── app.py
│   └── config.py
│
├── data/
│   ├── endgame/
│   ├── middlegame/
│   ├── openings/
│   └── puzzles/
│
├── frontend/
│   ├── css/
│   ├── js/
│   │   ├── core/
│   │   └── views/
│   └── vendor/
│
├── tests/
│   ├── test_api.py
│   └── verify_content.mjs
│
├── tools/
│   ├── engine.mjs
│   └── generate_puzzles.mjs
│
├── instance/
├── requirements.txt
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Python 3.10 or later
- Node.js 20 or later (for content verification)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/sh3954-design/Caissora.git
```

### 2. Navigate to the project

```bash
cd Caissora
```

### 3. Create a virtual environment

```bash
python -m venv .venv
```

### 4. Activate the environment

**Windows PowerShell:**

```powershell
.venv\Scripts\Activate.ps1
```

**macOS / Linux:**

```bash
source .venv/bin/activate
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Start the application

```bash
python -m backend.app
```

### 7. Open Caissora

Visit:

http://127.0.0.1:5000

<sub>Note: Do not open frontend/index.html directly. The application requires the backend server to function properly.</sub>

The SQLite database is automatically created inside `instance/` on the first run.

## 🔍 Opening Explorer Setup (Optional)

Caissora supports the Lichess Opening Explorer.

To enable it:

1. Visit [Lichess OAuth Token](https://lichess.org/account/oauth/token).
2. Create an access token.
3. Set the `LICHESS_TOKEN` environment variable before starting the server.

The token stays on the server and is not exposed to the frontend.

The rest of Caissora works without this integration.

## 🧪 Testing

Caissora includes automated tests and chess-content validation.

**Install pytest:**

```bash
pip install pytest
```

**Run backend tests:**

```bash
python -m pytest tests
```

**Verify chess content and move legality:**

```bash
node tests/verify_content.mjs
```

**Run verification with Stockfish:**

```bash
node tests/verify_content.mjs --engine
```

The Stockfish verification checks the solutions and may take several minutes.

## 📚 Adding Chess Content

Chess lessons and puzzles are stored as JSON files.

You can add content to:

- `data/openings/`
- `data/middlegame/`
- `data/endgame/`

Follow the structure of existing entries.

**Content guidelines:**
- Every entry must have a unique ID.
- Moves must use Standard Algebraic Notation (SAN).
- Moves can include explanations.

Example:

```json
{
  "moves": [
    "e4",
    ["e5", "Black contests the center."],
    "Nf3"
  ]
}
```

After adding content, restart the server and run the content verification.

### Generate More Puzzles

```bash
node tools/generate_puzzles.mjs 200
```

This generates 200 puzzles and overwrites `data/puzzles/generated.json`.

**Important:** Puzzle progress is associated with puzzle IDs. Generate additional puzzles before users build up progress history.

## 📝 Content & Development Notes

Caissora is an evolving project.

- Lessons contain original educational text and have not been reviewed by a titled chess player.
- Tactical puzzles are generated from games Stockfish played against itself with random mistakes.
- Puzzle difficulty numbers are estimates based on theme and length, not officially measured ratings.

### Current Development Limitations

Some features and chess concepts are not implemented yet:

- Triangulation and zugzwang.
- Knight and same-coloured bishop endgames.
- Queen and complex endgames.
- Advanced strategy topics, including space, pawn structures, piece coordination, prophylaxis, and positional sacrifices.
- Training reminders.
- Password reset.
- PGN import currently reads the main line only.
- Position-editor setups currently drop castling rights.

## 🌐 Deployment

The command:

```bash
python -m backend.app
```

starts a development server and is not intended for public production hosting.

For public deployment, consider:

- A production WSGI server.
- HTTPS.
- `SECURE_COOKIES=1`.
- A fixed and secure `SECRET_KEY`.
- Shared rate limiting, since the login limiter is per process.
- PostgreSQL for production database requirements.

Environment settings are documented in `.env.example`. The file is not automatically loaded.

## 📦 Third-Party Components & Licenses

Caissora uses the following third-party components:

| Component | Version | License |
|---|---|---|
| chess.js | 1.4.0 | BSD-2-Clause |
| chessboard2 | 0.5.0 | ISC |
| Stockfish.js | 19 Lite | GPL-3.0 |
| Chess piece images | Wikipedia set by Colin M. L. Burnett | CC BY-SA 3.0 |

**Stockfish licensing notice:**

Stockfish.js is distributed under GPL-3.0. When distributing this application, retain `frontend/vendor/stockfish/Copying.txt` and provide the engine source code:

[Stockfish.js Source Repository](https://github.com/nmrugg/stockfish.js)

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit your improvements.
5. Submit a Pull Request.

## 🎯 Our Vision

Caissora is built around one simple idea: **chess improvement comes from understanding, not memorization alone.**

From learning basic opening principles to exploring advanced positional concepts, the goal is to provide a structured environment where every player can continue learning and improving.

---

<div align="center">

# ♟️ CAISSORA

### Think Better. Play Better. Become Better.

**Built with a passion for chess and continuous learning.**

[GitHub Repository](https://github.com/sh3954-design/Caissora)

</div>