import os
import shutil
import joblib
import pandas as pd
from pathlib import Path
from fastapi import UploadFile, HTTPException
from app.config import settings

def save_uploaded_file(upload_file: UploadFile) -> Path:
    """Save an incoming uploaded file to the configured uploads folder."""
    file_ext = Path(upload_file.filename).suffix.lower()
    if file_ext not in [".csv", ".xlsx", ".xls"]:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file format '{file_ext}'. Please upload a CSV or Excel file."
        )
    
    file_path = settings.UPLOAD_DIR / upload_file.filename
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

def save_trained_model(model_obj, model_filename: str) -> Path:
    """Serialize and save a trained model pipeline via joblib."""
    dest_path = settings.MODEL_DIR / model_filename
    joblib.dump(model_obj, dest_path)
    return dest_path

def load_trained_model(model_filename: str):
    """Deserialize a saved model artifact."""
    model_path = settings.MODEL_DIR / model_filename
    if not model_path.exists():
        raise HTTPException(status_code=404, detail=f"Model artifact not found: {model_filename}")
    return joblib.load(model_path)
