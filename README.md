# Disaster Preparedness & Response Education System

A full-stack web application designed to help users learn about disasters, access emergency information, and improve disaster preparedness through an interactive educational platform.

## Features

- **Dashboard:** Central interface for accessing disaster preparedness resources.
- **Disaster Guide:** Educational information about floods, earthquakes, fires, and cyclones.
- **Disaster Alerts:** Displays disaster alerts with severity and location information.
- **Emergency Contacts:** Provides important emergency contact numbers.
- **Interactive Quiz:** Tests users' knowledge of disaster safety and preparedness.
- **User Authentication:** Registration and login functionality.
- **Responsive Frontend:** React-based interface with navigation between different sections.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Backend | Python, FastAPI |
| Database | SQLite |
| API Integration | REST APIs, Axios |
| Routing | React Router |
| Development Tools | VS Code, Git, GitHub |

## Project Structure

```text
disaster-preparedness-response-system/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── routes/
│       ├── auth.py
│       ├── alerts.py
│       ├── contacts.py
│       ├── disasters.py
│       └── quiz.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/puruvashishtha776-ai/disaster-preparedness-response-system.git
```

```bash
cd disaster-preparedness-response-system
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

Backend runs at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API status |
| GET | `/disasters` | Retrieve disaster information |
| GET | `/alerts` | Retrieve disaster alerts |
| GET | `/contacts` | Retrieve emergency contacts |
| GET | `/quiz` | Retrieve quiz question |
| POST | `/signup` | Register a user |
| POST | `/login` | Authenticate a user |

## Database

SQLite is used to store user registration information.

The database is created automatically by the backend authentication module when the application starts.

## Future Improvements

- Integration with real-time disaster alert services.
- Location-based emergency notifications.
- Expanded disaster preparedness learning resources.
- Improved authentication and security.
- Additional interactive quizzes and assessments.

## Author

**Puru Vashishtha**

GitHub: [puruvashishtha776-ai](https://github.com/puruvashishtha776-ai)

---

*Developed as a practical full-stack development project.*
