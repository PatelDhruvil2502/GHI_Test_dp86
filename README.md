# Full-Stack Developer Technical Assessment

CS Team Assessment - Flask File Manager & Next.js Dashboard Migration.

## Repository Structure

```
├── README.md           # Setup instructions (this file)
├── BUG_REPORT.md       # Bug documentation
├── flask-app/          # Fixed Flask application
│   ├── app.py
│   ├── requirements.txt
│   └── templates/
└── next-app/           # Next.js dashboard application
    ├── app/
    ├── lib/
    └── README.md
```

## Quick Start

### Flask App (Port 5000)

```bash
cd flask-app
pip install -r requirements.txt   # or: python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt
python app.py
```

Visit: http://localhost:5000  
Login: test@example.com / password123

### Next.js App (Port 3000)

```bash
cd next-app
npm install
npm run dev
```

Visit: http://localhost:3000/dashboard

## Features

**Flask:** User login/logout, dashboard, file upload (simulated), search  
**Next.js:** Dashboard with file list, loading state, TypeScript, TailwindCSS

See `BUG_REPORT.md` for bug documentation and fixes.

## Troubleshooting

**Port already in use?**
```bash
# Kill process on port 5000 (Mac/Linux)
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Module not found?**
Make sure Flask is installed:
```bash
pip install Flask
```

**Permission denied?**
Use pip3 or add --user flag:
```bash
pip3 install -r requirements.txt
# or
pip install --user -r requirements.txt
```
