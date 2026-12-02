from fastapi import APIRouter, HTTPException, Depends
from fastapi.responses import FileResponse
from app.utils.file_handler import load_trained_model, get_user_model_dir, safe_filename
from app.utils.validation import sanitize_json_value
from app.utils.auth import require_user_id
from app.services.predictor import extract_feature_options

router = APIRouter(prefix="/model", tags=["Model"])


@router.get("/list")
async def list_models(user_id: str = Depends(require_user_id)):
    """List all saved trained models for the signed-in user, newest first."""
    models = []
    model_dir = get_user_model_dir(user_id)
    model_paths = sorted(
        model_dir.glob("*.joblib"),
        key=lambda p: p.stat().st_mtime,
        reverse=True,
    )
    for model_path in model_paths:
        try:
            artifact = load_trained_model(model_path.name, user_id=user_id)
            models.append({
                "filename": model_path.name,
                "task_type": artifact.get("task_type"),
                "target_column": artifact.get("target_column"),
                "raw_features": artifact.get("raw_features", []),
                "feature_options": extract_feature_options(artifact.get("preprocessor")),
                "metrics": artifact.get("metrics"),
                "size_bytes": model_path.stat().st_size,
            })
        except Exception:
            models.append({
                "filename": model_path.name,
                "size_bytes": model_path.stat().st_size,
            })

    return sanitize_json_value({"models": models})


@router.get("/download/{model_filename}")
async def download_model(
    model_filename: str,
    user_id: str = Depends(require_user_id),
):
    """Download the signed-in user's trained model artifact (.joblib)."""
    clean_name = safe_filename(model_filename)
    file_path = get_user_model_dir(user_id) / clean_name
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Model file not found in your workspace.")

    return FileResponse(
        path=file_path,
        filename=clean_name,
        media_type="application/octet-stream",
    )
