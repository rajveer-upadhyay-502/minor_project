# ⚡ ModelForge

**ModelForge** is an end-to-end Automated Machine Learning (AutoML) platform designed to simplify the entire machine learning lifecycle—from raw dataset ingestion and exploratory profiling to automated preprocessing, model benchmarking, evaluation, selection, and real-time inference.

---

## 🏗️ Project Architecture

```
ModelForge/
│
├── frontend/                         # React + Tailwind CSS (Vite)
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/               # Reusable UI components
│       ├── pages/                    # Application views
│       ├── services/                 # API integration (Axios)
│       ├── App.jsx                   # Layout & Routing
│       ├── main.jsx                  # React DOM entry
│       └── index.css                 # Tailwind CSS styles
│
├── backend/                          # Python FastAPI Server
│   ├── app/
│   │   ├── main.py                   # FastAPI entry point
│   │   ├── config.py                 # Configuration & MongoDB settings
│   │   ├── routes/                   # API endpoint routers
│   │   ├── services/                 # AutoML, Preprocessing, Evaluation
│   │   ├── models/                   # Classifier & Regressor definitions
│   │   └── utils/                    # File handling and validation
│   ├── uploads/                      # Staged dataset files
│   ├── trained_models/               # Serialized model artifacts
│   ├── requirements.txt              # Python dependencies
│   └── README.md
│
├── datasets/                         # Sample datasets
│   ├── classification/               # e.g., Iris
│   └── regression/                   # e.g., Housing sample
│
├── tests/                            # Pytest suite for backend
│   ├── test_profiler.py
│   ├── test_preprocessor.py
│   ├── test_automl.py
│   └── test_prediction.py
│
├── .gitignore
├── README.md
└── LICENSE
```

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js** (v18+) & **npm**
- **Python** (v3.10+)
- *(Optional)* **MongoDB** (Local instance or MongoDB Atlas)

---

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create and activate a virtual environment
python -m venv venv
# On Windows:
.\venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the FastAPI development server
uvicorn app.main:app --reload --port 8000
```
Interactive API documentation will be available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

---

### 3. Frontend Setup
```bash
# In a new terminal, navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite development server
npm run dev
```
Open `http://localhost:5173` in your browser.

---

### 4. Running Backend Tests
```bash
# From the project root with virtual environment activated:
pytest tests/
```

---

## 🍃 MongoDB Integration
ModelForge comes with out-of-the-box MongoDB connection handling configured via `backend/app/config.py` and `backend/app/main.py`. Set your connection URI in `.env`:
```env
MONGODB_URL=mongodb://localhost:27107
DATABASE_NAME=modelforge_db
```

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
