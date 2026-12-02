from pydantic import BaseModel, Field
from fastapi import APIRouter, HTTPException, Depends
from app.utils.file_handler import load_dataset, get_user_upload_dir, safe_filename
from app.utils.validation import validate_dataset, validate_target_column
from app.utils.auth import require_user_id
from app.services.automl import run_automl

router = APIRouter(prefix="/training", tags=["Training"])


class TrainingRequest(BaseModel):
    filename: str = Field(..., description="Dataset filename in user's uploads directory")
    target_column: str = Field(..., description="Name of the target column to predict")
    task_type: str = Field("classification", description="'classification' or 'regression'")
    test_size: float = Field(0.2, ge=0.1, le=0.5, description="Test split proportion")


@router.post("/start")
async def start_training_endpoint(
    req: TrainingRequest,
    user_id: str = Depends(require_user_id),
):
    """Execute the AutoML training pipeline on the signed-in user's dataset."""
    file_path = get_user_upload_dir(user_id) / safe_filename(req.filename)
    if not file_path.exists():
        raise HTTPException(status_code=404, detail=f"Dataset file '{req.filename}' not found in your workspace.")

    df = load_dataset(file_path)
    validate_dataset(df)
    validate_target_column(df, req.target_column)

    try:
        results = run_automl(
            df=df,
            target_column=req.target_column,
            task_type=req.task_type,
            test_size=req.test_size,
            user_id=user_id,
        )
        return {
            "status": "completed",
            "results": results,
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AutoML training failed: {str(e)}")
