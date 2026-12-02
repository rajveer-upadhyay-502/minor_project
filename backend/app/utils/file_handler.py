import shutil
import joblib
import pandas as pd
from pathlib import Path
from fastapi import UploadFile, HTTPException
from app.config import settings


def get_user_upload_dir(user_id: str | None = None) -> Path:
    """Return the upload directory scoped to a specific user (or shared root in unit tests)."""
    target = settings.UPLOAD_DIR / user_id if user_id else settings.UPLOAD_DIR
    target.mkdir(parents=True, exist_ok=True)
    return target


def get_user_model_dir(user_id: str | None = None) -> Path:
    """Return the model artifact directory scoped to a specific user."""
    target = settings.MODEL_DIR / user_id if user_id else settings.MODEL_DIR
    target.mkdir(parents=True, exist_ok=True)
    return target


def safe_filename(filename: str) -> str:
    """Strip directory components to prevent path traversal."""
    clean = Path(filename).name
    if not clean or clean in {".", ".."}:
        raise HTTPException(status_code=400, detail="Invalid filename.")
    return clean


def save_uploaded_file(upload_file: UploadFile, user_id: str | None = None) -> Path:
    """Save an incoming uploaded file to the user's uploads folder."""
    filename = safe_filename(upload_file.filename or "")
    file_ext = Path(filename).suffix.lower()
    if file_ext not in [".csv", ".xlsx", ".xls"]:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file format '{file_ext}'. Please upload a CSV or Excel file.",
        )

    file_path = get_user_upload_dir(user_id) / filename
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(upload_file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")
    finally:
        upload_file.file.close()

    return file_path


def load_dataset(file_path: str | Path) -> pd.DataFrame:
    """Read CSV or Excel into a pandas DataFrame."""
    path = Path(file_path)
    if not path.exists():
        raise HTTPException(status_code=404, detail=f"Dataset file not found: {path.name}")

    suffix = path.suffix.lower()
    if suffix == ".csv":
        return pd.read_csv(path)
    elif suffix in [".xlsx", ".xls"]:
        return pd.read_excel(path)
    else:
        raise HTTPException(status_code=400, detail=f"Unsupported file type: {suffix}")


def save_trained_model(model_obj, model_filename: str, user_id: str | None = None) -> Path:
    """Serialize and save a trained model pipeline via joblib inside the user's directory."""
    clean_name = safe_filename(model_filename)
    dest_path = get_user_model_dir(user_id) / clean_name
    joblib.dump(model_obj, dest_path)
    return dest_path


def load_trained_model(model_filename: str, user_id: str | None = None):
    """Deserialize a saved model artifact from the user's directory."""
    clean_name = safe_filename(model_filename)
    model_path = get_user_model_dir(user_id) / clean_name
    if not model_path.exists():
        raise HTTPException(status_code=404, detail=f"Model artifact not found: {clean_name}")
    return joblib.load(model_path)
