from pathlib import Path
from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from app.config import settings
from app.utils.file_handler import load_trained_model

router = APIRouter(prefix="/model", tags=["Model"])

@router.get("/list")
async def list_models():
    """List all saved trained models."""
    models = []
    for model_path in settings.MODEL_DIR.glob("*.joblib"):
        try:
            artifact = load_trained_model(model_path.name)
            models.append({
                "filename": model_path.name,
                "task_type": artifact.get("task_type"),
                "target_column": artifact.get("target_column"),
                "metrics": artifact.get("metrics"),
                "size_bytes": model_path.stat().st_size
            })
        except Exception:
            models.append({
                "filename": model_path.name,
                "size_bytes": model_path.stat().st_size
            })
            
    return {"models": models}

@router.get("/download/{model_filename}")
async def download_model(model_filename: str):
    """Download the trained model artifact (.joblib)."""
    file_path = settings.MODEL_DIR / model_filename
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Model file not found")
        
    return FileResponse(
        path=file_path,
        filename=model_filename,
        media_type="application/octet-stream"
    )
