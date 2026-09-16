# 🧠 ModelForge Backend

FastAPI-powered RESTful backend engine for ModelForge. It manages dataset uploading, automated profiling, preprocessing, multi-algorithm AutoML training, evaluation metrics, and real-time model inference.

---

## 🛠️ Tech Stack
- **Framework**: FastAPI
- **Server**: Uvicorn
- **Machine Learning**: Scikit-Learn, Pandas, NumPy, Joblib
- **Database (Ready)**: Motor / PyMongo (Asynchronous MongoDB driver)
- **Data Validation**: Pydantic v2

---

## 🚀 Running the Backend

1. **Create and activate a virtual environment**:
   ```bash
   python -m venv venv
   # Windows:
   .\venv\Scripts\activate
   # Linux/macOS:
   source venv/bin/activate
   ```

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Environment**:
   Copy `.env.example` or configure `app/config.py`.
   Default MongoDB URL: `mongodb://localhost:27017`

4. **Launch Server**:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

5. **API Documentation**:
   - Interactive Swagger Docs: `http://localhost:8000/docs`
   - ReDoc: `http://localhost:8000/redoc`
