from pydantic import BaseModel
from fastapi import APIRouter
from app.services.predictor import predict_single, predict_batch

router = APIRouter(prefix="/prediction", tags=["Prediction"])

class SinglePredictionRequest(BaseModel):
    model_filename: str
    features: dict

class BatchPredictionRequest(BaseModel):
    model_filename: str
    records: list[dict]

@router.post("/single")
async def single_predict_endpoint(req: SinglePredictionRequest):
    """Generate prediction for a single row of input features."""
    return predict_single(req.model_filename, req.features)

@router.post("/batch")
async def batch_predict_endpoint(req: BatchPredictionRequest):
    """Generate predictions for a list of input feature records."""
    predictions = predict_batch(req.model_filename, req.records)
    return {
        "model_filename": req.model_filename,
        "count": len(predictions),
        "predictions": predictions
    }
