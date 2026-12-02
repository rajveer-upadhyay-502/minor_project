from pydantic import BaseModel
from fastapi import APIRouter, Depends
from app.utils.auth import require_user_id
from app.services.predictor import predict_single, predict_batch

router = APIRouter(prefix="/prediction", tags=["Prediction"])


class SinglePredictionRequest(BaseModel):
    model_filename: str
    features: dict


class BatchPredictionRequest(BaseModel):
    model_filename: str
    records: list[dict]


@router.post("/single")
async def single_predict_endpoint(
    req: SinglePredictionRequest,
    user_id: str = Depends(require_user_id),
):
    """Generate prediction for a single row of input features using the user's model."""
    return predict_single(req.model_filename, req.features, user_id=user_id)


@router.post("/batch")
async def batch_predict_endpoint(
    req: BatchPredictionRequest,
    user_id: str = Depends(require_user_id),
):
    """Generate predictions for a list of input feature records using the user's model."""
    predictions = predict_batch(req.model_filename, req.records, user_id=user_id)
    return {
        "model_filename": req.model_filename,
        "count": len(predictions),
        "predictions": predictions,
    }
